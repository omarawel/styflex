'use client';

import React, { useEffect, ReactNode } from 'react';
import {
  getAuth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  type User,
} from 'firebase/auth';
import { app, db } from '@/lib/firebase/config';
import { doc, setDoc, getDoc, updateDoc, serverTimestamp, getFirestore, collection, writeBatch } from 'firebase/firestore';
import { useAuthStore, AuthContext, type AuthUser, type AuthContextType } from './auth-context';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

const auth = getAuth(app);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { user, loading, setUser, setLoading, refreshUser } = useAuthStore();

  const fetchUserData = async (firebaseUser: User): Promise<AuthUser> => {
    let userDocRef = doc(db, 'users', firebaseUser.uid);
    let userDoc = await getDoc(userDocRef);
    let userWithData: AuthUser;

    if (userDoc.exists()) {
        const userData = userDoc.data();
        userWithData = { 
            ...firebaseUser, 
            ...userData,
            role: userData.role || 'customer',
        };
    } else {
        // If not in 'users', check 'admins'
        userDocRef = doc(db, 'admins', firebaseUser.uid);
        userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
            const adminData = userDoc.data();
            userWithData = {
                ...firebaseUser,
                ...adminData,
                role: 'admin',
            }
        } else {
            userWithData = { ...firebaseUser, role: 'customer' };
        }
    }
    setUser(userWithData);
    return userWithData;
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        await fetchUserData(firebaseUser);
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [setUser, setLoading]);


  const signUp = async (email: string, pass: string, role: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
    const firebaseUser = userCredential.user;
    
    let userDocRef;
    let userData: any = {
      uid: firebaseUser.uid,
      email: firebaseUser.email,
      role: role,
      createdAt: serverTimestamp(),
    };

    if (role === 'admin') {
      userDocRef = doc(db, 'admins', firebaseUser.uid);
      // specific admin data if any
    } else {
      userDocRef = doc(db, 'users', firebaseUser.uid);
      userData.onboardingCompleted = false;
      if (role === 'salon') {
        userData.approved = false;
        userData.profileStatus = 'approved';
      }
    }

    setDoc(userDocRef, userData).catch(error => {
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: userDocRef.path,
          operation: 'create',
          requestResourceData: userData,
        })
      )
    });

    const userWithData: AuthUser = { ...firebaseUser, ...userData };
    setUser(userWithData);

    return userCredential;
  };

  const signIn = async (email: string, pass: string): Promise<AuthUser> => {
    const userCredential = await signInWithEmailAndPassword(auth, email, pass);
    const userWithData = await fetchUserData(userCredential.user);
    return userWithData;
  };

  const sendPasswordReset = (email: string) => {
    return sendPasswordResetEmail(auth, email);
  };

  const updateUserOnboarding = async (data: any) => {
    const currentUser = useAuthStore.getState().user;
    if (!currentUser) throw new Error("User not authenticated");
    
    let updateData: any = {
      onboardingCompleted: true,
    };
    
    // For customers, structure the profile data correctly
    if (currentUser.role === 'customer') {
      const { selectedPlan, ...profileInfo } = data;
      updateData = { ...updateData, ...profileInfo };

      // If a plan was selected during customer onboarding, set up the subscription object
      if (selectedPlan) {
          const plan = selectedPlan.toLowerCase();
          let remainingServices = 0;
          if (plan === 'basic') remainingServices = 1;
          if (plan === 'premium') remainingServices = 2;
          if (plan === 'pro') remainingServices = 3;

          const renewalDate = new Date();
          renewalDate.setMonth(renewalDate.getMonth() + 1);

          updateData.subscription = {
              plan: plan,
              remainingServices: remainingServices,
              renewalDate: renewalDate.toISOString(),
              stripeSubscriptionId: `sub_mock_${Date.now()}` // Mock ID
          }
      }
    }
    // For salons, structure the data differently
    else if (currentUser.role === 'salon') {
        const { services, ...profileData } = data;
        updateData = { ...updateData, ...profileData };
    }
    
    const userDocRef = doc(db, "users", currentUser.uid);

    // If it's a salon, also handle the services subcollection in a batch
    if (currentUser.role === 'salon' && data.services) {
        const batch = writeBatch(db);
        batch.update(userDocRef, updateData);

        const serviceNames = data.services.split(',').map((s: string) => s.trim()).filter(Boolean);
        for (const name of serviceNames) {
            const serviceDocRef = doc(collection(db, "users", currentUser.uid, "services"));
            batch.set(serviceDocRef, {
                name: name,
                description: 'Standard-Service',
                price: 30,
                duration: 30,
            });
        }
        await batch.commit().catch(error => {
            errorEmitter.emit('permission-error', new FirestorePermissionError({
                path: userDocRef.path, // Path is approximate for batch
                operation: 'write',
                requestResourceData: updateData
            }));
        });

    } else {
        // For customers or salons without services in onboarding
        updateDoc(userDocRef, updateData).catch(error => {
            errorEmitter.emit('permission-error', new FirestorePermissionError({
                path: userDocRef.path,
                operation: 'update',
                requestResourceData: updateData
            }));
        });
    }

    await refreshUser();
  }

  const firebaseSignOut = () => {
    return signOut(auth);
  };

  const value: AuthContextType = {
    user,
    loading,
    signUp,
    signIn,
    signOut: firebaseSignOut,
    sendPasswordReset,
    updateUserOnboarding,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

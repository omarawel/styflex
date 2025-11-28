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
import { doc, setDoc, getDoc, updateDoc, serverTimestamp, getFirestore } from 'firebase/firestore';
import { useAuthStore, AuthContext, type AuthUser, type AuthContextType } from './auth-context';

const auth = getAuth(app);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { user, loading, setUser, setLoading, refreshUser } = useAuthStore();

  const fetchUserData = async (firebaseUser: User): Promise<AuthUser> => {
    const userDocRef = doc(db, 'users', firebaseUser.uid);
    const userDoc = await getDoc(userDocRef);
    let userWithData: AuthUser;
    if (userDoc.exists()) {
        const userData = userDoc.data();
        userWithData = { 
            ...firebaseUser, 
            ...userData,
            role: userData.role || 'customer',
        };
    } else {
        userWithData = { ...firebaseUser, role: 'customer' };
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
    
    const userDocRef = doc(db, 'users', firebaseUser.uid);
    const userData: any = {
      uid: firebaseUser.uid,
      email: firebaseUser.email,
      role: role,
      onboardingCompleted: false,
      createdAt: serverTimestamp(),
    };
    if (role === 'salon') {
      userData.approved = false;
      userData.profileStatus = 'approved'; // Start with an approved (empty) profile
    }

    await setDoc(userDocRef, userData);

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
    const userDocRef = doc(db, "users", currentUser.uid);

    let updateData: any = {
      ...data,
      onboardingCompleted: true,
    };

    // If a plan was selected during customer onboarding, set up the subscription object
    if (data.selectedPlan && currentUser.role === 'customer') {
        const plan = data.selectedPlan.toLowerCase();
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

    await updateDoc(userDocRef, updateData);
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

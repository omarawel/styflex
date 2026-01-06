
'use client';

import React, { useEffect, ReactNode } from 'react';
import {
  getAuth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  sendEmailVerification,
  signInWithPopup,
  GoogleAuthProvider,
  type User,
} from 'firebase/auth';
import { app, db } from '@/lib/firebase/config';
import { doc, setDoc, getDoc, updateDoc, serverTimestamp, getFirestore, collection, writeBatch } from 'firebase/firestore';
import { useAuthStore, AuthContext, type AuthUser, type AuthContextType } from './auth-context';

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { user, loading, setUser, setLoading, refreshUser } = useAuthStore();

  const fetchUserData = async (firebaseUser: User, isNewUser: boolean = false): Promise<AuthUser> => {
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
            // This is a new user, create their document.
            // For Google Sign-In, we leave the role undefined so they are forced into role selection.
            const newUserDocRef = doc(db, 'users', firebaseUser.uid);
            const newUserData = {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                name: firebaseUser.displayName,
                role: undefined, // Explicitly set role to undefined for new Google users
                onboardingCompleted: false,
                createdAt: serverTimestamp(),
            };
            await setDoc(newUserDocRef, newUserData);
            userWithData = { ...firebaseUser, ...newUserData };
        }
    }
    setUser(userWithData);
    return userWithData;
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // With Google Sign-In, email is always verified.
        await fetchUserData(firebaseUser);
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [setUser, setLoading]);


  const signUp = async (email: string, pass: string, role: string, name: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
    const firebaseUser = userCredential.user;
    
    let userDocRef;
    let userData: any = {
      uid: firebaseUser.uid,
      email: firebaseUser.email,
      name: name,
      role: role,
      createdAt: serverTimestamp(),
    };

    if (role === 'admin') {
      userDocRef = doc(db, 'admins', firebaseUser.uid);
    } else {
      userDocRef = doc(db, 'users', firebaseUser.uid);
      userData.onboardingCompleted = false;
      if (role === 'salon') {
        userData.approved = false;
        userData.profileStatus = 'approved';
      }
    }

    await setDoc(userDocRef, userData);
    await sendEmailVerification(firebaseUser);

    // Sign out the user immediately so they have to log in after verification
    await signOut(auth);
    setUser(null);

    return userCredential;
  };

  const signIn = async (email: string, pass: string): Promise<AuthUser> => {
    const userCredential = await signInWithEmailAndPassword(auth, email, pass);
    if (!userCredential.user.emailVerified) {
        await signOut(auth);
        throw new Error("Bitte bestätigen Sie Ihre E-Mail-Adresse, bevor Sie sich anmelden.");
    }
    const userWithData = await fetchUserData(userCredential.user);
    return userWithData;
  };

  const signInWithGoogle = async (): Promise<AuthUser> => {
    const userCredential = await signInWithPopup(auth, googleProvider);
    // Check if it's a new user by checking for the creation time in metadata
    const isNewUser = userCredential.user.metadata.creationTime === userCredential.user.metadata.lastSignInTime;
    const userWithData = await fetchUserData(userCredential.user, isNewUser);
    return userWithData;
  };

  const sendPasswordReset = (email: string) => {
    return sendPasswordResetEmail(auth, email);
  };

  const updateUserOnboarding = async (data: any) => {
    const currentUser = useAuthStore.getState().user;
    if (!currentUser) throw new Error("User not authenticated");
    
    const { services, ...profileData } = data;
    const updateData = { ...profileData, onboardingCompleted: true };
    
    const userDocRef = doc(db, "users", currentUser.uid);

    if (currentUser.role === 'salon' && services) {
        const batch = writeBatch(db);
        batch.update(userDocRef, updateData);

        const serviceNames = services.split(',').map((s: string) => s.trim()).filter(Boolean);
        for (const name of serviceNames) {
            const serviceDocRef = doc(collection(db, "users", currentUser.uid, "services"));
            batch.set(serviceDocRef, {
                name: name,
                description: 'Standard-Service',
                price: 30,
                duration: 30,
            });
        }
        await batch.commit();

    } else {
        await updateDoc(userDocRef, updateData);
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
    signInWithGoogle,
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

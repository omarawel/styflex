
'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
  getAuth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  User,
} from 'firebase/auth';
import { app, db } from '@/lib/firebase/config';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';


// Extend the User type to include a custom role property
interface AuthUser extends User {
  role?: string;
  onboardingCompleted?: boolean;
  [key: string]: any; // Allow for other properties from Firestore
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  signUp: (email: string, pass: string, role: string) => Promise<any>;
  signIn: (email: string, pass: string) => Promise<any>;
  signOut: () => Promise<void>;
  updateUserOnboarding: (data: any) => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const auth = getAuth(app);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUserData = async (firebaseUser: User) => {
    const userDocRef = doc(db, 'users', firebaseUser.uid);
    const userDoc = await getDoc(userDocRef);
    if (userDoc.exists()) {
        const userData = userDoc.data();
        const userWithData: AuthUser = { 
            ...firebaseUser, 
            ...userData,
            role: userData.role || 'customer',
            onboardingCompleted: userData.onboardingCompleted || false,
        };
        setUser(userWithData);
    } else {
        // Fallback if doc doesn't exist for some reason
        setUser({ ...firebaseUser, role: 'customer', onboardingCompleted: false });
    }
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
  }, []);

  const refreshUser = async () => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      setLoading(true);
      await fetchUserData(currentUser);
      setLoading(false);
    }
  }

  const signUp = async (email: string, pass: string, role: string) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
    const firebaseUser = userCredential.user;
    
    // Save the user's role to Firestore
    const userDocRef = doc(db, 'users', firebaseUser.uid);
    const userData = {
      uid: firebaseUser.uid,
      email: firebaseUser.email,
      role: role,
      onboardingCompleted: false, // Set onboarding as incomplete
    };
    await setDoc(userDocRef, userData);

    const userWithRole: AuthUser = { ...firebaseUser, ...userData };
    setUser(userWithRole);

    return userCredential;
  };

  const signIn = async (email: string, pass: string) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, pass);
    await fetchUserData(userCredential.user);
    return userCredential;
  };

  const updateUserOnboarding = async (data: any) => {
    if (!user) throw new Error("User not authenticated");
    const userDocRef = doc(db, "users", user.uid);
    await updateDoc(userDocRef, {
        ...data,
        onboardingCompleted: true,
    });
    // Refresh user state to reflect completion
    await refreshUser();
  }

  const firebaseSignOut = () => {
    return signOut(auth);
  };

  const value = {
    user,
    loading,
    signUp,
    signIn,
    signOut: firebaseSignOut,
    updateUserOnboarding,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};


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
import { doc, setDoc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Zustand for immediate state access
import { create } from 'zustand';

// Extend the User type to include a custom role property
interface AuthUser extends User {
  role?: string;
  onboardingCompleted?: boolean;
  approved?: boolean;
  [key: string]: any; // Allow for other properties from Firestore
}

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  setUser: (user: AuthUser | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    loading: true,
    setUser: (user) => set({ user }),
    setLoading: (loading) => set({ loading }),
}));


interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  signUp: (email: string, pass: string, role: string) => Promise<any>;
  signIn: (email: string, pass: string) => Promise<AuthUser>;
  signOut: () => Promise<void>;
  updateUserOnboarding: (data: any) => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const auth = getAuth(app);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { user, setUser, loading, setLoading } = useAuthStore();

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
            onboardingCompleted: userData.onboardingCompleted || false,
            approved: userData.approved || false,
        };
    } else {
        // Fallback if doc doesn't exist for some reason
        userWithData = { ...firebaseUser, role: 'customer', onboardingCompleted: false, approved: false };
    }
    // Set user state in Zustand store
    useAuthStore.setState({ user: userWithData });
    return userWithData;
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        await fetchUserData(firebaseUser);
      } else {
        useAuthStore.setState({ user: null });
      }
      useAuthStore.setState({ loading: false });
    });
    return () => unsubscribe();
  }, []);

  const refreshUser = async () => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      useAuthStore.setState({ loading: true });
      await fetchUserData(currentUser);
      useAuthStore.setState({ loading: false });
    }
  }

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
      userData.approved = false; // Salons must be approved
    }

    await setDoc(userDocRef, userData);

    const userWithData: AuthUser = { ...firebaseUser, ...userData };
    useAuthStore.setState({ user: userWithData });

    return userCredential;
  };

  const signIn = async (email: string, pass: string): Promise<AuthUser> => {
    const userCredential = await signInWithEmailAndPassword(auth, email, pass);
    const userWithData = await fetchUserData(userCredential.user);
    return userWithData;
  };

  const updateUserOnboarding = async (data: any) => {
    const currentUser = useAuthStore.getState().user;
    if (!currentUser) throw new Error("User not authenticated");
    const userDocRef = doc(db, "users", currentUser.uid);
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

// This hook provides reactive state for components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  // Subscribe to Zustand store changes
  const { user, loading } = useAuthStore();
  return { ...context, user, loading };
};

// Add a static property to the hook for direct, non-reactive access to the store
useAuth.getState = useAuthStore.getState;

    
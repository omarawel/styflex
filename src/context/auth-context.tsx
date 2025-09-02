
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

interface Subscription {
    plan: 'basic' | 'premium' | 'pro';
    remainingServices: number;
    renewalDate: string; // ISO String
    stripeSubscriptionId: string;
}

// Extend the User type to include our custom data
interface AuthUser extends User {
  role?: string;
  onboardingCompleted?: boolean;
  approved?: boolean;
  profileStatus?: 'approved' | 'pending_changes' | 'rejected';
  subscription?: Subscription;
  galleryImageUrls?: string[];
  [key: string]: any; // Allow for other properties from Firestore
}

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  setUser: (user: AuthUser | null) => void;
  setLoading: (loading: boolean) => void;
  refreshUser: () => Promise<void>;
}

const auth = getAuth(app);

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    loading: true,
    setUser: (user) => set({ user }),
    setLoading: (loading) => set({ loading }),
    refreshUser: async () => {
        const currentUser = auth.currentUser;
        if (currentUser) {
            set({ loading: true });
            const userDocRef = doc(db, 'users', currentUser.uid);
            const userDoc = await getDoc(userDocRef);
            let userWithData: AuthUser;
            if (userDoc.exists()) {
                const userData = userDoc.data();
                userWithData = { 
                    ...currentUser, 
                    ...userData,
                };
            } else {
                userWithData = { ...currentUser, role: 'customer' };
            }
            set({ user: userWithData, loading: false });
        }
    }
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

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { user, loading } = useAuthStore();
  const { refreshUser, setUser, setLoading } = useAuthStore.getState();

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
  const { user, loading } = useAuthStore();
  return { ...context, user, loading };
};

useAuth.getState = useAuthStore.getState;

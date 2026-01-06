
'use client';

import React, { useContext, useEffect } from 'react';
import {
  getAuth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  type User,
} from 'firebase/auth';
import { db, app } from '@/lib/firebase/config';
import { doc, setDoc, getDoc, updateDoc, serverTimestamp, getFirestore } from 'firebase/firestore';

// Zustand for immediate state access
import { create } from 'zustand';

interface Subscription {
    plan: 'basic' | 'premium' | 'pro';
    remainingServices: number;
    renewalDate: string; // ISO String
    stripeSubscriptionId: string;
}

// Extend the User type to include our custom data
export interface AuthUser extends User {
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
            await currentUser.reload(); // Reload user to get latest emailVerified status
            if (!currentUser.emailVerified) {
                set({ user: null, loading: false });
                return;
            }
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


export interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  signUp: (email: string, pass: string, role: string, name: string) => Promise<any>;
  signIn: (email: string, pass: string) => Promise<AuthUser>;
  signInWithGoogle: () => Promise<AuthUser>;
  signOut: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  updateUserOnboarding: (data: any) => Promise<void>;
  refreshUser: () => Promise<void>;
}

export const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  // Also pull from the store to ensure we have the latest state, especially for non-hook usage.
  const { user, loading } = useAuthStore.getState();
  return { ...context, user, loading };
};

// Expose the store's getState method for direct, non-reactive access.
useAuth.getState = useAuthStore.getState;

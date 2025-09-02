
'use server';

import { collection, query, where, getDocs, limit, orderBy, doc, updateDoc, Timestamp, getCountFromServer, DocumentData, getDoc } from "firebase/firestore";
import { db } from "./config";

export interface AdminUser {
    uid: string;
    email: string;
    role: 'customer' | 'salon' | 'admin';
    onboardingCompleted: boolean;
    approved?: boolean;
    disabled?: boolean;
    profileStatus?: 'approved' | 'pending_changes' | 'rejected';
    name?: string;
    salonName?: string;
    address?: string;
    phone?: string;
    website?: string;
    description?: string;
    specialties?: string;
    profilePictureUrl?: string;
    createdAt?: string; 
}

export interface PublicStats {
    totalCustomers: number;
    totalSalons: number;
    totalRevenue: number; // Placeholder for now
}

// Helper function to process documents and convert Timestamps
function processUserDoc(doc: DocumentData): AdminUser {
    const data = doc.data();
    return {
        ...data,
        createdAt: data.createdAt?.toDate().toISOString(),
    } as AdminUser;
}


export async function getRecentUsers(count: number = 5): Promise<AdminUser[]> {
    const usersRef = collection(db, "users");
    const q = query(usersRef, orderBy("createdAt", "desc"), limit(count));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...processUserDoc(doc) }));
}

export async function getAllUsers(): Promise<AdminUser[]> {
    const usersRef = collection(db, "users");
    const q = query(usersRef, orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...processUserDoc(doc) }));
}

export async function getUserByUid(uid: string): Promise<AdminUser | null> {
    const userDocRef = doc(db, 'users', uid);
    const userDoc = await getDoc(userDocRef);
    if (userDoc.exists()) {
        return processUserDoc(userDoc);
    }
    return null;
}

export async function getPendingSalons(): Promise<AdminUser[]> {
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("role", "==", "salon"), where("approved", "==", false));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...processUserDoc(doc) }));
}

async function getUserDocRefByUid(uid: string): Promise<DocumentData> {
    // This function might be problematic if UID doesn't match doc ID.
    // Assuming UID is the document ID for simplicity in admin actions.
    const docRef = doc(db, "users", uid);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) {
         throw new Error(`User with uid ${uid} not found.`);
    }
    return docRef;
}


export async function approveSalon(uid: string): Promise<void> {
    const userDocRef = await getUserDocRefByUid(uid);
    await updateDoc(userDocRef, {
        approved: true
    });
}

export async function rejectSalon(uid: string): Promise<void> {
    const userDocRef = await getUserDocRefByUid(uid);
    await updateDoc(userDocRef, {
        approved: false, 
    });
}

export async function toggleUserDisabledStatus(uid: string, currentState: boolean): Promise<void> {
    const userDocRef = doc(db, "users", uid);
    await updateDoc(userDocRef, {
        disabled: !currentState
    });
}

export async function getTotalUsers(): Promise<number> {
    const usersRef = collection(db, "users");
    const snapshot = await getCountFromServer(usersRef);
    return snapshot.data().count;
}

export async function getActiveSalons(): Promise<number> {
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("role", "==", "salon"), where("approved", "==", true));
    const snapshot = await getCountFromServer(q);
    return snapshot.data().count;
}

export async function getPublicStats(): Promise<PublicStats> {
    try {
        const usersRef = collection(db, "users");

        const customersQuery = query(usersRef, where("role", "==", "customer"));
        const customersSnapshot = await getCountFromServer(customersQuery);
        const totalCustomers = customersSnapshot.data().count;

        const salonsQuery = query(usersRef, where("role", "==", "salon"), where("approved", "==", true));
        const salonsSnapshot = await getCountFromServer(salonsQuery);
        const totalSalons = salonsSnapshot.data().count;

        // Placeholder for revenue calculation, as pricing is not in bookings yet
        const totalRevenue = 0;

        return {
            totalCustomers,
            totalSalons,
            totalRevenue,
        };
    } catch (error) {
        console.error("Error fetching public stats:", error);
        // Return zeroed stats on error
        return {
            totalCustomers: 0,
            totalSalons: 0,
            totalRevenue: 0,
        };
    }
}

// Admin function to get salons with pending profile changes
export async function getPendingProfileApprovals(): Promise<any[]> {
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("role", "==", "salon"), where("profileStatus", "==", "pending_changes"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}


// Admin function to approve or reject profile changes
export async function setProfileStatus(uid: string, status: 'approved' | 'rejected'): Promise<void> {
    const userDocRef = doc(db, "users", uid);
    const updateData: { profileStatus: 'approved' | 'rejected'; lastAction?: any } = {
        profileStatus: status
    };

    if (status === 'rejected') {
        // Here you might want to revert changes or add a rejection reason field.
        // For now, we just mark it as rejected.
    }
    
    await updateDoc(userDocRef, updateData);
}

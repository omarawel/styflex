
'use server';

import { collection, query, where, getDocs, limit, orderBy, doc, updateDoc, Timestamp, getCountFromServer, DocumentReference, DocumentData } from "firebase/firestore";
import { db } from "./config";

export interface AdminUser {
    uid: string;
    email: string;
    role: 'customer' | 'salon' | 'admin';
    onboardingCompleted: boolean;
    approved?: boolean;
    name?: string;
    salonName?: string;
    createdAt?: Timestamp;
}

export interface PublicStats {
    totalCustomers: number;
    totalSalons: number;
    totalRevenue: number; // Placeholder for now
}


export async function getRecentUsers(count: number = 5): Promise<AdminUser[]> {
    const usersRef = collection(db, "users");
    const q = query(usersRef, orderBy("createdAt", "desc"), limit(count));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as AdminUser);
}

export async function getAllUsers(): Promise<AdminUser[]> {
    const usersRef = collection(db, "users");
    const q = query(usersRef, orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as AdminUser);
}

export async function getPendingSalons(): Promise<AdminUser[]> {
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("role", "==", "salon"), where("approved", "==", false));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as AdminUser);
}

async function findUserDocRefByUid(uid: string): Promise<DocumentReference<DocumentData>> {
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("uid", "==", uid), limit(1));
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) {
        throw new Error(`User with uid ${uid} not found.`);
    }
    return querySnapshot.docs[0].ref;
}

export async function approveSalon(uid: string): Promise<void> {
    const userDocRef = await findUserDocRefByUid(uid);
    await updateDoc(userDocRef, {
        approved: true
    });
}

export async function rejectSalon(uid: string): Promise<void> {
    const userDocRef = await findUserDocRefByUid(uid);
    await updateDoc(userDocRef, {
        approved: false,
        status: 'rejected'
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

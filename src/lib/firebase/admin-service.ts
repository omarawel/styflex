
'use server';

import { collection, query, where, getDocs, limit, orderBy, doc, updateDoc, Timestamp,getCountFromServer } from "firebase/firestore";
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


export async function getRecentUsers(count: number = 5): Promise<AdminUser[]> {
    const usersRef = collection(db, "users");
    const q = query(usersRef, orderBy("createdAt", "desc"), limit(count));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as AdminUser);
}

export async function getPendingSalons(): Promise<AdminUser[]> {
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("role", "==", "salon"), where("approved", "==", false));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as AdminUser);
}

export async function approveSalon(uid: string): Promise<void> {
    const userDocRef = doc(db, "users", uid);
    await updateDoc(userDocRef, {
        approved: true
    });
}

export async function rejectSalon(uid: string): Promise<void> {
     const userDocRef = doc(db, "users", uid);
    await updateDoc(userDocRef, {
        approved: false, // Or you could delete the doc, or set a 'rejected' status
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
    

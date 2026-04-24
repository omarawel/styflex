
'use server';

import { collection, query, where, getDocs, limit, orderBy, doc, updateDoc, Timestamp, getCountFromServer, DocumentData, getDoc, writeBatch, onSnapshot, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./config";
import { mockSalons, mockProducts } from "../mock-data";
import { Salon } from "../types/salon";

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
    pendingProfileData?: any; // To store temporary changes
    galleryImageUrls?: string[];
}

export interface PublicStats {
    totalCustomers: number;
    totalSalons: number;
    totalRevenue: number; // Placeholder for now
}

// Helper function to process documents and convert Timestamps
function processUserDoc(doc: DocumentData): AdminUser {
    const data = doc.data();
    const createdAt = data.createdAt;
    return {
        ...data,
        id: doc.id,
        createdAt: createdAt instanceof Timestamp ? createdAt.toDate().toISOString() : createdAt,
    } as AdminUser;
}

// NOTE: These functions are now illustrative for onSnapshot usage.
// In a real server component, you can't use hooks or continuous listeners.
// You would need to set up a different architecture (e.g., streaming) for realtime updates.
// For client components, using `onSnapshot` inside `useEffect` is the way.

export async function getRecentUsers(count: number = 5): Promise<AdminUser[]> {
    const usersRef = collection(db, "users");
    const q = query(usersRef, orderBy("createdAt", "desc"), limit(count));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => processUserDoc(doc));
}

export async function getAllUsers(): Promise<AdminUser[]> {
    const usersRef = collection(db, "users");
    const q = query(usersRef, orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => processUserDoc(doc));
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
    return querySnapshot.docs.map(doc => processUserDoc(doc));
}

async function getUserDocRefByUid(uid: string): Promise<DocumentData> {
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

// This function can't be real-time on the server.
export async function getPublicStats(): Promise<PublicStats> {
    try {
        const usersRef = collection(db, "users");

        const customersQuery = query(usersRef, where("role", "==", "customer"));
        const customersSnapshot = await getCountFromServer(customersQuery);
        const totalCustomers = customersSnapshot.data().count;

        const salonsQuery = query(usersRef, where("role", "==", "salon"), where("approved", "==", true));
        const salonsSnapshot = await getCountFromServer(salonsQuery);
        const totalSalons = salonsSnapshot.data().count;

        const totalRevenue = 0;

        return {
            totalCustomers,
            totalSalons,
            totalRevenue,
        };
    } catch (error) {
        console.error("Error fetching public stats:", error);
        return { totalCustomers: 0, totalSalons: 0, totalRevenue: 0 };
    }
}

export async function getPendingProfileApprovals(): Promise<any[]> {
    const usersRef = collection(db, "users");
    const q = query(usersRef, where("role", "==", "salon"), where("profileStatus", "==", "pending_changes"));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => {
        const data = doc.data();
        return { 
            id: doc.id,
            salonName: data.salonName,
            email: data.email,
            ...data.pendingProfileData
        };
    });
}

export async function setProfileStatus(uid: string, status: 'approved' | 'rejected'): Promise<void> {
    const userDocRef = doc(db, "users", uid);
    const docSnap = await getDoc(userDocRef);

    if (!docSnap.exists()) {
        throw new Error("User document not found.");
    }

    const userData = docSnap.data();
    const batch = writeBatch(db);

    if (status === 'approved' && userData.pendingProfileData) {
        const approvedData = { ...userData.pendingProfileData };
        batch.update(userDocRef, approvedData);
    }
    
    batch.update(userDocRef, {
        profileStatus: status,
        pendingProfileData: null,
    });
    
    await batch.commit();
}


export async function saveMockSalonsToDb(): Promise<{ saved: number; skipped: number }> {
    const batch = writeBatch(db);
    let savedCount = 0;
    let skippedCount = 0;

    for (const salon of mockSalons) {
        const salonRef = doc(db, "users", salon.uid);
        const docSnap = await getDoc(salonRef);

        if (docSnap.exists()) {
            skippedCount++;
            continue; // Skip if salon already exists
        }

        const { services, ...salonData } = salon;

        const salonDbData = {
            ...salonData,
            approved: true, // Mock salons are pre-approved
            onboardingCompleted: true,
            createdAt: serverTimestamp()
        };

        batch.set(salonRef, salonDbData);

        // Add services to subcollection
        if (services && services.length > 0) {
            for (const service of services) {
                const serviceRef = doc(collection(salonRef, "services"));
                batch.set(serviceRef, service);
            }
        }
        savedCount++;
    }

    await batch.commit();
    return { saved: savedCount, skipped: skippedCount };
}

export async function saveMockProductsToDb(): Promise<{ saved: number; skipped: number }> {
    const batch = writeBatch(db);
    const productsRef = collection(db, "products");
    let savedCount = 0;
    let skippedCount = 0;

    for (const product of mockProducts) {
        const q = query(productsRef, where("name", "==", product.name));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            skippedCount++;
            continue; // Skip if product with same name exists
        }

        const newProductRef = doc(productsRef);
        batch.set(newProductRef, {
            ...product,
            createdAt: serverTimestamp()
        });
        savedCount++;
    }

    await batch.commit();
    return { saved: savedCount, skipped: skippedCount };
}

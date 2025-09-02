
'use server';

import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, serverTimestamp, query, orderBy, where, limit, DocumentData } from "firebase/firestore";
import { db } from "./config";
import type { SalonService, ServiceSchemaType } from "@/lib/types/salon-service";
import type { Salon } from "@/lib/types/salon";


// Helper function to process documents and convert Timestamps
function processSalonDoc(doc: DocumentData): Salon {
    const data = doc.data();
    const createdAt = data.createdAt;
    return {
        ...data,
        uid: doc.id, // or data.uid if you store it in the document
        createdAt: createdAt?.toDate ? createdAt.toDate().toISOString() : createdAt,
    } as Salon;
}


// Get all services for a salon
export async function getSalonServices(salonId: string): Promise<SalonService[]> {
    const servicesRef = collection(db, "users", salonId, "services");
    const q = query(servicesRef, orderBy("name", "asc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as SalonService));
}

// Add a new service to a salon
export async function addSalonService(salonId: string, serviceData: ServiceSchemaType): Promise<void> {
    const servicesRef = collection(db, "users", salonId, "services");
    await addDoc(servicesRef, {
        ...serviceData,
        createdAt: serverTimestamp()
    });
}

// Update an existing service for a salon
export async function updateSalonService(salonId: string, serviceId: string, serviceData: ServiceSchemaType): Promise<void> {
    const serviceDocRef = doc(db, "users", salonId, "services", serviceId);
    await updateDoc(serviceDocRef, serviceData);
}

// Delete a service from a salon
export async function deleteSalonService(salonId: string, serviceId: string): Promise<void> {
    const serviceDocRef = doc(db, "users", salonId, "services", serviceId);
    await deleteDoc(serviceDocRef);
}

// Update salon profile data
export async function updateSalonProfile(uid: string, data: any, requiresApproval: boolean = false): Promise<void> {
    const userDocRef = doc(db, "users", uid);
    
    if (requiresApproval) {
       // Store changes in a temporary field for admin review
       await updateDoc(userDocRef, {
           profileStatus: 'pending_changes',
           pendingProfileData: data,
       });
    } else {
        // Directly update the profile for non-public data
        await updateDoc(userDocRef, data);
    }
}


export async function getFeaturedSalonsFromDB(section: string, count: number = 3): Promise<Salon[]> {
    const requestsRef = collection(db, "featureRequests");
    const approvedRequestsQuery = query(
        requestsRef, 
        where("status", "==", "approved"),
        where("sections", "array-contains", section),
        orderBy("createdAt", "desc"),
        limit(count)
    );
    
    const requestSnapshot = await getDocs(approvedRequestsQuery);
    if (requestSnapshot.empty) {
        return [];
    }

    const salonIds = requestSnapshot.docs.map(doc => doc.data().salonId);
     if (salonIds.length === 0) {
        return [];
    }

    const salonsRef = collection(db, "users");
    const salonsQuery = query(salonsRef, where("uid", "in", salonIds));

    const salonSnapshot = await getDocs(salonsQuery);
    
    const salons = salonSnapshot.docs.map(processSalonDoc);

    // Fetch services for each salon
    for (const salon of salons) {
        salon.services = await getSalonServices(salon.uid);
    }

    return salons;

}

export async function getAllApprovedSalons(count: number = 6): Promise<Salon[]> {
    const salonsRef = collection(db, "users");
    const q = query(
        salonsRef, 
        where("role", "==", "salon"), 
        where("approved", "==", true),
        orderBy("createdAt", "desc"),
        limit(count)
    );
    const querySnapshot = await getDocs(q);
    const salons = querySnapshot.docs.map(processSalonDoc);

    // Fetch services for each salon
    for (const salon of salons) {
        salon.services = await getSalonServices(salon.uid);
    }

    return salons;
}

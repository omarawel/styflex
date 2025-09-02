
'use server';

import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, serverTimestamp, query, orderBy } from "firebase/firestore";
import { db } from "./config";
import type { SalonService, ServiceSchemaType } from "@/lib/types/salon-service";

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
    const processedData = { ...data };
    
    // Set status to pending for admin review if specified
    if (requiresApproval) {
       processedData.profileStatus = 'pending_changes';
    }

    await updateDoc(userDocRef, processedData);
}

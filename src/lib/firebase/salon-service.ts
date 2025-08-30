
'use server';

import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, serverTimestamp, query, orderBy, DocumentData } from "firebase/firestore";
import { db } from "./config";
import { z } from "zod";

// Zod Schema for validation
export const serviceSchema = z.object({
    name: z.string().min(3, "Name muss mindestens 3 Zeichen lang sein."),
    description: z.string().optional(),
    price: z.preprocess(
        (val) => (typeof val === 'string' ? parseFloat(val.replace(',', '.')) : val),
        z.number().min(0, "Preis muss eine positive Zahl sein.")
    ),
    duration: z.preprocess(
        (val) => (typeof val === 'string' ? parseInt(val, 10) : val),
        z.number().int().min(5, "Dauer muss mindestens 5 Minuten betragen.")
    ),
});

export type ServiceSchemaType = z.infer<typeof serviceSchema>;

export interface SalonService extends ServiceSchemaType {
    id: string;
}

// Helper to get the services subcollection for a salon
const getServicesCollection = (salonId: string) => {
    return collection(db, "users", salonId, "services");
};

// Get all services for a salon
export async function getSalonServices(salonId: string): Promise<SalonService[]> {
    const servicesRef = getServicesCollection(salonId);
    const q = query(servicesRef, orderBy("name", "asc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as SalonService));
}

// Add a new service to a salon
export async function addSalonService(salonId: string, serviceData: ServiceSchemaType): Promise<void> {
    const servicesRef = getServicesCollection(salonId);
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

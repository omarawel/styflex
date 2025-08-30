
'use server';

import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, serverTimestamp, query, orderBy, where, getCountFromServer, DocumentData } from "firebase/firestore";
import { db, storage } from "./config";
import type { SalonService, ServiceSchemaType } from "@/lib/types/salon-service";
import { ref, uploadString, getDownloadURL } from 'firebase/storage';

// Helper to upload an image if it's a new data URI
async function uploadImage(uid: string, imageType: 'profile' | 'gallery', dataUrl: string, index?: number): Promise<string> {
    if (dataUrl.startsWith('data:')) {
        const path = imageType === 'gallery' ? `salon-profiles/${uid}/gallery_${index}_${Date.now()}` : `salon-profiles/${uid}/profile_${Date.now()}`;
        const storageRef = ref(storage, path);
        const snapshot = await uploadString(storageRef, dataUrl, 'data_url');
        return getDownloadURL(snapshot.ref);
    }
    return dataUrl; // It's already a URL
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
    const processedData = { ...data };

    // Handle profile picture upload if it's a public profile update
    if (requiresApproval && processedData.profilePictureUrl && processedData.profilePictureUrl.startsWith('data:')) {
        processedData.profilePictureUrl = await uploadImage(uid, 'profile', processedData.profilePictureUrl);
    }

    // Handle gallery images upload if it's a public profile update
    if (requiresApproval && processedData.galleryImageUrls && Array.isArray(processedData.galleryImageUrls)) {
        processedData.galleryImageUrls = await Promise.all(
            processedData.galleryImageUrls.map((url: string, index: number) => 
                url.startsWith('data:') ? uploadImage(uid, 'gallery', url, index) : url
            )
        );
    }
    
    // Set status to pending for admin review if specified
    if (requiresApproval) {
       processedData.profileStatus = 'pending_changes';
    }

    await updateDoc(userDocRef, processedData);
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


'use server';

import { collection, addDoc, serverTimestamp, getDocs, query, where, doc, updateDoc, orderBy, DocumentData, limit, deleteDoc, setDoc, Timestamp } from "firebase/firestore";
import { db } from "./config";

interface FeatureRequestData {
    salonId: string;
    salonName: string;
    sections: string[];
    message: string;
}

export interface FeatureRequest extends FeatureRequestData {
    id: string;
    status: 'pending' | 'approved' | 'rejected';
    createdAt: string;
}

export async function submitFeatureRequest(data: { salonId: string; salonName: string; section: string; message: string; }): Promise<void> {
    try {
        await addDoc(collection(db, "featureRequests"), {
            salonId: data.salonId,
            salonName: data.salonName,
            sections: [data.section], // Store as an array
            message: data.message,
            status: 'pending',
            createdAt: serverTimestamp(),
        });
    } catch (error) {
        console.error("Error submitting feature request:", error);
        throw new Error("Could not submit request.");
    }
}

function processFeatureRequestDoc(doc: DocumentData): FeatureRequest {
    const data = doc.data();
    const createdAt = data.createdAt;
    return {
        id: doc.id,
        ...data,
        createdAt: createdAt instanceof Timestamp ? createdAt.toDate().toISOString() : createdAt,
    } as FeatureRequest;
}


export async function getFeatureRequests(status?: 'pending' | 'approved' | 'rejected'): Promise<FeatureRequest[]> {
    try {
        const requestsRef = collection(db, "featureRequests");
        let q;
        if (status) {
            q = query(requestsRef, where("status", "==", status), orderBy("createdAt", "desc"));
        } else {
            q = query(requestsRef, orderBy("createdAt", "desc"));
        }
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(processFeatureRequestDoc);
    } catch (error) {
        console.error("Error fetching feature requests:", error);
        return [];
    }
}

export async function updateFeatureRequestStatus(requestId: string, status: 'approved' | 'rejected'): Promise<void> {
    const requestDocRef = doc(db, "featureRequests", requestId);
    await updateDoc(requestDocRef, {
        status: status,
    });
}

// Get the current feature request for a specific salon, regardless of status
export async function getFeatureRequestForSalon(salonId: string): Promise<FeatureRequest | null> {
    const requestsRef = collection(db, "featureRequests");
    const q = query(requestsRef, where("salonId", "==", salonId), limit(1));
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) {
        return null;
    }
    return processFeatureRequestDoc(querySnapshot.docs[0]);
}

// Admin action to assign a salon to a feature section
export async function assignSalonToFeatureSection(salonId: string, salonName: string, sections: string[]): Promise<void> {
    // Check if a request already exists
    const existingRequest = await getFeatureRequestForSalon(salonId);

    const requestData = {
        salonId,
        salonName,
        sections,
        message: 'Assigned by admin',
        status: 'approved',
        createdAt: serverTimestamp(),
    };

    if (existingRequest) {
        // Update the existing document
        const requestDocRef = doc(db, "featureRequests", existingRequest.id);
        await updateDoc(requestDocRef, {
            sections: sections,
            status: 'approved',
            message: 'Updated by admin',
        });
    } else {
        // Create a new one
        await addDoc(collection(db, "featureRequests"), requestData);
    }
}

export async function removeSalonFromFeatured(requestId: string): Promise<void> {
     const requestDocRef = doc(db, "featureRequests", requestId);
     // We can either delete it or set status to 'rejected'
     // Deleting is cleaner if we don't need a history of rejections.
     await deleteDoc(requestDocRef);
}

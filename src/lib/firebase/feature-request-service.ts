
'use server';

import { collection, addDoc, serverTimestamp, getDocs, query, where, doc, updateDoc, orderBy, DocumentData } from "firebase/firestore";
import { db } from "./config";

interface FeatureRequestData {
    salonId: string;
    salonName: string;
    section: string;
    message: string;
}

export interface FeatureRequest extends FeatureRequestData {
    id: string;
    status: 'pending' | 'approved' | 'rejected';
    createdAt: string;
}

export async function submitFeatureRequest(data: FeatureRequestData): Promise<void> {
    try {
        await addDoc(collection(db, "featureRequests"), {
            ...data,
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
    return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate().toISOString(),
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

    
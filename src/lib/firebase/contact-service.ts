
'use server';

import { collection, addDoc, serverTimestamp, getDocs, query, orderBy, limit, DocumentData } from "firebase/firestore";
import { db } from "./config";

interface ContactData {
    name: string;
    email: string;
    message: string;
}

export interface ContactMessage extends ContactData {
    id: string;
    createdAt: string; // Changed from Timestamp
}

export async function saveContactMessage(data: ContactData): Promise<void> {
    try {
        await addDoc(collection(db, "contactMessages"), {
            ...data,
            createdAt: serverTimestamp(),
            status: 'new' // a status field for tracking
        });
    } catch (error) {
        console.error("Error saving contact message:", error);
        throw new Error("Could not save message.");
    }
}

function processContactMessageDoc(doc: DocumentData): ContactMessage {
    const data = doc.data();
    return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate().toISOString(),
    } as ContactMessage
}


export async function getRecentContactMessages(count: number = 10): Promise<ContactMessage[]> {
    try {
        const messagesRef = collection(db, "contactMessages");
        const q = query(messagesRef, orderBy("createdAt", "desc"), limit(count));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(processContactMessageDoc);
    } catch (error) {
        console.error("Error fetching contact messages:", error);
        return [];
    }
}

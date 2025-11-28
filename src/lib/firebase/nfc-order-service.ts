
'use server';

import { collection, addDoc, serverTimestamp, getDocs, query, orderBy, DocumentData, Timestamp, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "./config";

interface ShippingAddress {
    name: string;
    address: string;
    city: string;
    zip: string;
    country: string;
}

interface NfcOrderData {
    cardType: string;
    userId: string;
    userEmail: string;
    userName: string;
    shippingAddress: ShippingAddress;
}

export interface NfcOrder extends NfcOrderData {
    id: string;
    createdAt: string;
    status: 'pending' | 'completed';
}

export async function createNfcOrder(data: NfcOrderData): Promise<void> {
    try {
        await addDoc(collection(db, "nfcOrders"), {
            ...data,
            createdAt: serverTimestamp(),
            status: 'pending'
        });
    } catch (error) {
        console.error("Error creating NFC order:", error);
        throw new Error("Could not create order.");
    }
}

function processOrderDoc(doc: DocumentData): NfcOrder {
    const data = doc.data();
    const createdAt = data.createdAt;
    return {
        id: doc.id,
        ...data,
        createdAt: createdAt instanceof Timestamp ? createdAt.toDate().toISOString() : new Date().toISOString(),
    } as NfcOrder;
}

export async function getNfcOrders(): Promise<NfcOrder[]> {
    try {
        const ordersRef = collection(db, "nfcOrders");
        const q = query(ordersRef, orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(processOrderDoc);
    } catch (error) {
        console.error("Error fetching NFC orders:", error);
        return [];
    }
}

export async function updateNfcOrderStatus(orderId: string, status: 'pending' | 'completed'): Promise<void> {
    const orderRef = doc(db, "nfcOrders", orderId);
    await updateDoc(orderRef, { status });
}

export async function deleteNfcOrder(orderId: string): Promise<void> {
    const orderRef = doc(db, "nfcOrders", orderId);
    await deleteDoc(orderRef);
}

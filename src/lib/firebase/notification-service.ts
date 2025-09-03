
'use server';

import { collection, addDoc, serverTimestamp, getDocs, query, orderBy, writeBatch, doc, Timestamp, where } from "firebase/firestore";
import { db } from "./config";

export interface Notification {
    id: string;
    type: 'new_booking' | 'new_review' | 'system_update' | 'new_client';
    title: string;
    description: string;
    createdAt: string; // ISO String
    read: boolean;
}

interface NotificationData {
    type: string;
    title: string;
    description: string;
}

// Function to create a new notification for a salon
export async function createNotification(salonId: string, data: NotificationData): Promise<void> {
    try {
        const notificationsRef = collection(db, "users", salonId, "notifications");
        await addDoc(notificationsRef, {
            ...data,
            createdAt: serverTimestamp(),
            read: false,
        });
    } catch (error) {
        console.error(`Error creating notification for salon ${salonId}:`, error);
        // We don't throw an error here to not break the parent process (e.g., booking)
    }
}

// Function to get notifications for a salon
export async function getNotifications(salonId: string): Promise<Notification[]> {
    try {
        const notificationsRef = collection(db, "users", salonId, "notifications");
        const q = query(notificationsRef, orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => {
            const data = doc.data();
            const createdAt = data.createdAt as Timestamp;
            return {
                id: doc.id,
                ...data,
                createdAt: createdAt.toDate().toISOString(),
            } as Notification
        });
    } catch (error) {
        console.error(`Error fetching notifications for salon ${salonId}:`, error);
        return [];
    }
}

// Function to mark all unread notifications as read
export async function markAllNotificationsAsRead(salonId: string): Promise<void> {
    const notificationsRef = collection(db, "users", salonId, "notifications");
    const q = query(notificationsRef, where("read", "==", false));
    
    try {
        const querySnapshot = await getDocs(q);
        if (querySnapshot.empty) {
            return; // No unread notifications
        }
        
        const batch = writeBatch(db);
        querySnapshot.docs.forEach(docSnapshot => {
            batch.update(doc(db, "users", salonId, "notifications", docSnapshot.id), { read: true });
        });

        await batch.commit();

    } catch (error) {
         console.error(`Error marking notifications as read for salon ${salonId}:`, error);
         // Decide if you want to throw or just log
    }
}

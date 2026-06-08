
'use server';

import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./config";

const SETTINGS_COLLECTION_ID = "settings";
const GENERAL_SETTINGS_DOC_ID = "general";

export interface SocialLinks {
    facebook: string;
    instagram: string;
    x: string;
    github: string;
    tiktok: string;
    youtube: string;
}

export interface ApiKeys {
    stripeSecretKey?: string;
    stripeWebhookSecret?: string;
    vapidPublicKey?: string;
    vapidPrivateKey?: string;
}

export interface Settings {
    socialLinks?: SocialLinks;
    apiKeys?: ApiKeys;
    maintenanceMode?: boolean;
    announcement?: string;
    faviconUrl?: string; // Add faviconUrl to Settings interface
    [key: string]: any;
}

const docRef = doc(db, SETTINGS_COLLECTION_ID, GENERAL_SETTINGS_DOC_ID);

export async function getSettings(): Promise<Settings | null> {
    try {
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return docSnap.data() as Settings;
        } else {
            console.log("No general settings found.");
            return null;
        }
    } catch (error) {
        console.error("Error fetching general settings:", error);
        return null;
    }
}

export async function updateSettings(data: Partial<Settings>): Promise<void> {
    try {
        await setDoc(docRef, data, { merge: true });
    } catch (error) {
        console.error("Error updating general settings:", error);
        throw error;
    }
}

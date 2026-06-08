
'use client';

import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { storage } from "./config";

/**
 * Uploads a file to a specific path in Firebase Storage and returns the download URL.
 */
export async function uploadImage(path: string, file: File): Promise<string> {
    const storageRef = ref(storage, path);
    await uploadBytes(storageRef, file);
    return getDownloadURL(storageRef);
}

/**
 * Deletes an image from Firebase Storage by its download URL.
 */
export async function deleteImageByUrl(url: string): Promise<void> {
    if (!url || !url.includes('firebasestorage.googleapis.com')) return;
    try {
        const imageRef = ref(storage, url);
        await deleteObject(imageRef);
    } catch (error) {
        console.error("Error deleting image from storage:", error);
    }
}

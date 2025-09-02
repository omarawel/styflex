
'use server';

import { doc, getDoc, setDoc } from "firebase/firestore";
import { db, storage } from "./config";
import { ref, uploadString, getDownloadURL } from "firebase/storage";
import type { ImageType } from "@/app/admin/homepage-images/page";

const HOMEPAGE_IMAGES_DOC_ID = "homepageImages";
const SETTINGS_COLLECTION_ID = "settings";

const docRef = doc(db, SETTINGS_COLLECTION_ID, HOMEPAGE_IMAGES_DOC_ID);

export async function getHomepageImages() {
    try {
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return docSnap.data();
        } else {
            console.log("No homepage image settings found, will use initial data.");
            return null;
        }
    } catch (error) {
        console.error("Error fetching homepage images:", error);
        return null;
    }
}

// Helper to convert shareable URLs to direct image links
function convertToDirectUrl(url: string): string {
    try {
        const urlObject = new URL(url);

        // Handle Dropbox URLs
        if (urlObject.hostname === 'www.dropbox.com') {
            urlObject.hostname = 'dl.dropboxusercontent.com';
            urlObject.search = ''; // Remove params like ?rlkey=...
            return urlObject.toString();
        }

        // Handle Unsplash URLs
        if (urlObject.hostname === 'unsplash.com' && urlObject.pathname.includes('/photos/')) {
             // Correctly format for images.unsplash.com
            const photoId = urlObject.pathname.split('/').pop();
            return `https://images.unsplash.com/photo-${photoId}`;
        }

    } catch (e) {
        console.error("Invalid URL for conversion:", url, e);
        return url; // return original url if parsing fails
    }
    return url;
}


// Helper function to upload an image if it's a new data URI
async function uploadImageIfNeeded(image: ImageType): Promise<ImageType> {
    const processedUrl = convertToDirectUrl(image.imgSrc);
    if (processedUrl.startsWith('data:')) {
        try {
            const storageRef = ref(storage, `homepage-images/${image.id}-${new Date().getTime()}`);
            const snapshot = await uploadString(storageRef, processedUrl, 'data_url');
            const downloadURL = await getDownloadURL(snapshot.ref);
            return { ...image, imgSrc: downloadURL };
        } catch (error: any) {
            console.error('Storage Error in homepage-service:', {
                code: error.code,
                message: error.message,
                customData: error.customData,
                serverResponse: error.serverResponse
            });
            throw error;
        }
    }
    return { ...image, imgSrc: processedUrl };
}


export async function updateHomepageImages(data: object) {
    try {
        const processedData = JSON.parse(JSON.stringify(data));

        for (const sectionKey in processedData) {
            const section = processedData[sectionKey];
            
            if (section.images && Array.isArray(section.images)) {
                section.images = await Promise.all(section.images.map(uploadImageIfNeeded));
            }

            if (section.groups && Array.isArray(section.groups)) {
                for (const group of section.groups) {
                     if (group.images && Array.isArray(group.images)) {
                        group.images = await Promise.all(group.images.map(uploadImageIfNeeded));
                    }
                }
            }
        }

        await setDoc(docRef, processedData, { merge: true });

    } catch (error) {
        console.error("Error updating homepage images:", error);
        throw error;
    }
}

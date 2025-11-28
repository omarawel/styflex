
'use server';

import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./config";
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
    if (!url || typeof url !== 'string') return url;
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
            if (photoId?.startsWith('photo-')) {
                 return `https://images.unsplash.com/${photoId}`;
            }
            return `https://images.unsplash.com/photo-${photoId}`;
        }

    } catch (e) {
        // Not a valid URL, return as is (could be a data URI or placeholder)
        return url;
    }
    return url;
}


// Helper function to process an image. If it's a data URI, it's kept as is. If it's a known shareable URL, it's converted.
function processImage(image: ImageType): ImageType {
    // Check if imgSrc is a string, otherwise return the image as is
    if (typeof image.imgSrc !== 'string' || image.imgSrc.startsWith('data:')) {
        return image; // Keep data URI as is or if not a string
    }
    const processedUrl = convertToDirectUrl(image.imgSrc);
    return { ...image, imgSrc: processedUrl };
}


export async function updateHomepageImages(data: object) {
    try {
        // Deep copy to avoid modifying the original object
        const processedData = JSON.parse(JSON.stringify(data));

        for (const sectionKey in processedData) {
            const section = processedData[sectionKey];
            
            if (section.images && Array.isArray(section.images)) {
                section.images = section.images.map((img: ImageType) => img ? processImage(img) : null).filter(Boolean);
            }

            if (section.groups && Array.isArray(section.groups)) {
                for (const group of section.groups) {
                     if (group.images && Array.isArray(group.images)) {
                        group.images = group.images.map((img: ImageType) => img ? processImage(img) : null).filter(Boolean);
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

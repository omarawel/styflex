
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "./config";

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

export async function updateHomepageImages(data: object) {
     try {
        // Use setDoc with merge: true to create the document if it doesn't exist,
        // or update it if it does. This simplifies the logic.
        await setDoc(docRef, data, { merge: true });
    } catch (error) {
        console.error("Error updating homepage images:", error);
        throw error;
    }
}

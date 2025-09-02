
'use server';

import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, serverTimestamp, query, orderBy, DocumentData } from "firebase/firestore";
import { db, storage } from "./config";
import { ref, uploadString, getDownloadURL, deleteObject } from "firebase/storage";
import type { Product, ProductSchemaType } from "@/lib/types/product";

const PRODUCTS_COLLECTION = "products";

// Helper to upload image if it's a data URL
async function uploadImage(dataUrl: string, productId: string): Promise<string> {
    if (dataUrl.startsWith('data:')) {
        try {
            const storageRef = ref(storage, `products/${productId}/image`);
            const snapshot = await uploadString(storageRef, dataUrl, 'data_url');
            return getDownloadURL(snapshot.ref);
        } catch (error: any) {
             console.error('Storage Error in product-service:', {
                code: error.code,
                message: error.message,
                customData: error.customData,
                serverResponse: error.serverResponse
            });
            throw error;
        }
    }
    return dataUrl; // It's already a URL
}

// Helper function to process documents and convert Timestamps
function processProductDoc(doc: DocumentData): Product {
    const data = doc.data();
    return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate().toISOString(),
    } as Product;
}


// Get all products
export async function getProducts(): Promise<Product[]> {
    const productsRef = collection(db, PRODUCTS_COLLECTION);
    const q = query(productsRef, orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(processProductDoc);
}

// Add a new product
export async function addProduct(productData: ProductSchemaType): Promise<void> {
    // Create a temporary product data object without the image source
    const { imgSrc, ...dataWithoutImage } = productData;
    
    // Add the document to Firestore to get an ID
    const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), {
        ...dataWithoutImage,
        createdAt: serverTimestamp()
    });

    // Now, if there is an image, upload it using the document ID and update the document
    if (imgSrc) {
        try {
            const imageUrl = await uploadImage(imgSrc, docRef.id);
            await updateDoc(docRef, { imgSrc: imageUrl });
        } catch (error) {
            console.error("Error uploading image and updating document:", error);
            // Optional: delete the created document if image upload fails
            await deleteDoc(docRef);
            throw new Error("Failed to upload product image.");
        }
    }
}


// Update an existing product
export async function updateProduct(productId: string, productData: ProductSchemaType): Promise<void> {
    const docRef = doc(db, PRODUCTS_COLLECTION, productId);
    let finalProductData: any = { ...productData };
    
    // Check if imgSrc exists and needs to be uploaded (is a data URL)
    if (productData.imgSrc && productData.imgSrc.startsWith('data:')) {
        const imageUrl = await uploadImage(productData.imgSrc, productId);
        finalProductData.imgSrc = imageUrl;
    }
    
    await updateDoc(docRef, finalProductData);
}

// Delete a product
export async function deleteProduct(productId: string): Promise<void> {
    const docRef = doc(db, PRODUCTS_COLLECTION, productId);
    
    // Also delete the image from storage if it exists
    try {
        const imageRef = ref(storage, `products/${productId}/image`);
        await deleteObject(imageRef);
    } catch (error: any) {
        // It's okay if the object doesn't exist, we just want to ensure it's gone if it does.
        if (error.code !== 'storage/object-not-found') {
            console.warn("Could not delete product image, it might not exist or another error occurred.", error);
        }
    }
    
    await deleteDoc(docRef);
}

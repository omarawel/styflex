
'use server';

import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, serverTimestamp, query, orderBy, Timestamp } from "firebase/firestore";
import { db, storage } from "./config";
import { ref, uploadString, getDownloadURL, deleteObject } from "firebase/storage";
import { z } from "zod";

export const productSchema = z.object({
    name: z.string().min(3, "Name muss mindestens 3 Zeichen lang sein."),
    brand: z.string().min(2, "Marke muss mindestens 2 Zeichen lang sein."),
    price: z.preprocess(
        (val) => (typeof val === 'string' ? parseFloat(val.replace(',', '.')) : val),
        z.number().positive("Preis muss eine positive Zahl sein.")
    ),
    stock: z.preprocess(
        (val) => (typeof val === 'string' ? parseInt(val, 10) : val),
        z.number().int().min(0, "Lagerbestand kann nicht negativ sein.")
    ),
    rating: z.preprocess(
        (val) => (typeof val === 'string' ? parseFloat(val.replace(',', '.')) : val),
        z.number().min(0).max(5, "Bewertung muss zwischen 0 und 5 liegen.")
    ),
    description: z.string().optional(),
    imgSrc: z.string().optional(),
});

export type ProductSchemaType = z.infer<typeof productSchema>;

export interface Product extends ProductSchemaType {
    id: string;
    createdAt?: Timestamp;
}

const PRODUCTS_COLLECTION = "products";

// Helper to upload image if it's a data URL
async function uploadImage(dataUrl: string, productId: string): Promise<string> {
    if (dataUrl.startsWith('data:')) {
        const storageRef = ref(storage, `products/${productId}/image`);
        const snapshot = await uploadString(storageRef, dataUrl, 'data_url');
        return getDownloadURL(snapshot.ref);
    }
    return dataUrl; // It's already a URL
}

// Get all products
export async function getProducts(): Promise<Product[]> {
    const productsRef = collection(db, PRODUCTS_COLLECTION);
    const q = query(productsRef, orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
}

// Add a new product
export async function addProduct(productData: ProductSchemaType): Promise<void> {
    const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), {
        ...productData,
        createdAt: serverTimestamp()
    });
    if (productData.imgSrc) {
        const imageUrl = await uploadImage(productData.imgSrc, docRef.id);
        await updateDoc(docRef, { imgSrc: imageUrl });
    }
}

// Update an existing product
export async function updateProduct(productId: string, productData: ProductSchemaType): Promise<void> {
    const docRef = doc(db, PRODUCTS_COLLECTION, productId);
    let finalProductData: Partial<ProductSchemaType> = { ...productData };
    
    if (productData.imgSrc) {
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
        if (error.code !== 'storage/object-not-found') {
            console.warn("Could not delete product image, it might not exist.", error);
        }
    }
    
    await deleteDoc(docRef);
}

    
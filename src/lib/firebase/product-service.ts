
'use server';

import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, serverTimestamp, query, orderBy, DocumentData, Timestamp } from "firebase/firestore";
import { db } from "./config";
import type { Product, ProductSchemaType } from "@/lib/types/product";

const PRODUCTS_COLLECTION = "products";

// Helper function to process documents and convert Timestamps
function processProductDoc(doc: DocumentData): Product {
    const data = doc.data();
    const createdAt = data.createdAt;
    return {
        id: doc.id,
        ...data,
        createdAt: createdAt instanceof Timestamp ? createdAt.toDate().toISOString() : createdAt,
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
    await addDoc(collection(db, PRODUCTS_COLLECTION), {
        ...productData,
        createdAt: serverTimestamp()
    });
}


// Update an existing product
export async function updateProduct(productId: string, productData: ProductSchemaType): Promise<void> {
    const docRef = doc(db, PRODUCTS_COLLECTION, productId);
    await updateDoc(docRef, productData);
}

// Delete a product
export async function deleteProduct(productId: string): Promise<void> {
    const docRef = doc(db, PRODUCTS_COLLECTION, productId);
    await deleteDoc(docRef);
}

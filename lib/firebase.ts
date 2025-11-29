// Firebase configuration and data management
// NOTE: All Firebase functionality is currently commented out and uses mock data
// Enable when Firebase is properly configured

import { Product, Config } from '@/types';

// --- FIREBASE IMPORTS (COMMENTED - NOT YET CONFIGURED) ---
// import { initializeApp } from "firebase/app";
// import { 
//   getFirestore, 
//   collection, 
//   addDoc, 
//   updateDoc, 
//   deleteDoc, 
//   doc, 
//   onSnapshot, 
//   query, 
//   orderBy,
//   setDoc
// } from "firebase/firestore";
// import { getAuth, signInAnonymously, onAuthStateChanged, User } from "firebase/auth";

// --- FIREBASE CONFIGURATION (COMMENTED) ---
// declare const __firebase_config: string;
// declare const __app_id: string | undefined;
// declare const __initial_auth_token: string | undefined;

// const firebaseConfig = JSON.parse(__firebase_config);
// const app = initializeApp(firebaseConfig);
// export const db = getFirestore(app);
// export const auth = getAuth(app);
// export const appId = typeof __app_id !== 'undefined' ? __app_id : 'nonna-lu-default';

/**
 * Save a product (add new or update existing)
 * Currently MOCK implementation - not saving to Firebase
 */
export const saveProduct = async (
    product: Product,
    isNew: boolean
): Promise<void> => {
    // Mock implementation - no actual saving
    console.log(isNew ? 'Adding product (MOCK):' : 'Updating product (MOCK):', product);

    // Real implementation (commented):
    // if (isNew) {
    //   await addDoc(collection(db, 'artifacts', appId, 'public', 'data', 'products'), {
    //     ...product,
    //     available: true 
    //   });
    // } else {
    //   await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'products', product.id), product);
    // }
};

/**
 * Delete a product
 * Currently MOCK implementation - not deleting from Firebase
 */
export const deleteProduct = async (id: string): Promise<void> => {
    // Mock implementation
    console.log('Deleting product (MOCK):', id);

    // Real implementation (commented):
    // await deleteDoc(doc(db, 'artifacts', appId, 'public', 'data', 'products', id));
};

/**
 * Toggle product availability
 * Currently MOCK implementation - not updating Firebase
 */
export const toggleProductAvailability = async (
    product: Product
): Promise<void> => {
    // Mock implementation
    console.log('Toggling availability (MOCK):', product.id);

    // Real implementation (commented):
    // await updateDoc(doc(db, 'artifacts', appId, 'public', 'data', 'products', product.id), {
    //   available: !product.available
    // });
};

/**
 * Update shop configuration
 * Currently MOCK implementation - not saving to Firebase
 */
export const updateConfig = async (config: Config): Promise<void> => {
    // Mock implementation
    console.log('Updating config (MOCK):', config);

    // Real implementation (commented):
    // await setDoc(doc(db, 'artifacts', appId, 'public', 'data', 'config', 'mainSettings'), config);
};

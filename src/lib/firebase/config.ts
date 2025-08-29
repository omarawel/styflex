
// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC6Nhe7eKCPg8miGcUzJJ3kZZlTJz_Z3nk",
  authDomain: "styflex-kjl8y.firebaseapp.com",
  projectId: "styflex-kjl8y",
  storageBucket: "styflex-kjl8y.appspot.com",
  messagingSenderId: "707641504939",
  appId: "1:707641504939:web:664fb2371ae045a32733ee"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };

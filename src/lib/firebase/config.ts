// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "styflex-k6rxn",
  "appId": "1:323022740972:web:6b3135a2c0a4df8c6cb4c9",
  "storageBucket": "styflex-k6rxn.firebasestorage.app",
  "apiKey": "AIzaSyAkNYS2TUA7smC_th4ztBF5X234Hk7DYbU",
  "authDomain": "styflex-k6rxn.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "323022740972"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export { app };

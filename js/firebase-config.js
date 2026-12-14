
// Import Firebase services
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDnsRPwv-zZta2kL2COQhlxcW40xD7Uvhc",
    authDomain: "urbanthreadsstore-8fa76.firebaseapp.com",
    projectId: "urbanthreadsstore-8fa76",
    storageBucket: "urbanthreadsstore-8fa76.firebasestorage.app",
    messagingSenderId: "58530399857",
    appId: "1:58530399857:web:ff11b5eb22129f8d68bdd0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication and Firestore
const auth = getAuth(app);
const db = getFirestore(app);

// Export Firebase services
export { app, auth, db };

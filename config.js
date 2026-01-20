import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth"; 
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBqJvS3vct8Fn4YYL6HLkWNbZ6HvqTy-JA",
  authDomain: "chisendposproduction002.firebaseapp.com",
  databaseURL: "https://chisendposproduction002-default-rtdb.firebaseio.com",
  projectId: "chisendposproduction002",
  storageBucket: "chisendposproduction002.firebasestorage.app",
  messagingSenderId: "141093238900",
  appId: "1:141093238900:web:31ab4b2d19490788d63921",
  measurementId: "G-75BJ74KC5M"
};


const app = initializeApp(firebaseConfig);

// Initialize Firebase services using the modular SDK
const db = getDatabase(app);

// Initialize Firebase Auth with React Native persistence
const auth = getAuth(app);

export { db, auth };



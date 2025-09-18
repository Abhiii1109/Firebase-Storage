// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAYtLGyb8h30IO0LjTxXpDYNBZC8A6_TNU",
  authDomain: "storage-45407.firebaseapp.com",
  projectId: "storage-45407",
  storageBucket: "storage-45407.firebasestorage.app",
  messagingSenderId: "383752461976",
  appId: "1:383752461976:web:a914ff8edc9650740efaed",
  measurementId: "G-6NQ7VW3N4T"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };

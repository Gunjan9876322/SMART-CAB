import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDcEIxPujMNpcqMcIXIDrx3iAa5y7UW5NE",
  authDomain: "smart-cab-a0264.firebaseapp.com",
  projectId: "smart-cab-a0264",
  storageBucket: "smart-cab-a0264.firebasestorage.app",
  messagingSenderId: "406832115993",
  appId: "1:406832115993:web:945b0511ae3d459ba99588",
  measurementId: "G-HFE4QE4R2M"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

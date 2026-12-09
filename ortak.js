

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, doc, getDoc, setDoc, onSnapshot, writeBatch, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

 const firebaseConfig = {
    apiKey: "AIzaSyCqLR-wQd-rMX0pY-qBKm_OMB8IIXUBtjM",
    authDomain: "christmas-tree-b233f.firebaseapp.com",
    projectId: "christmas-tree-b233f",
    storageBucket: "christmas-tree-b233f.firebasestorage.app",
    messagingSenderId: "535526518833",
    appId: "1:535526518833:web:992e69f25f7176e29e6510"
  };


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export { collection, doc, getDoc, setDoc, onSnapshot, writeBatch, serverTimestamp,
         createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut };

export const ORNAMENTS = ['süs1.png','süs2.png','süs3.png','süs4.png','süs5.png','süs6.png','süs7.png','süs8.png','süs9.png','süs10.png','süs11.png','süs12.png'];
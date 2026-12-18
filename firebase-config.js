// Firebase SDK imports

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.1.0/firebase-app.js";

import {
    getAuth,
    setPersistence,
    browserLocalPersistence,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile
} from "https://www.gstatic.com/firebasejs/13.1.0/firebase-auth.js";

import {
    getFirestore,
    doc,
    getDoc,
    setDoc,
    updateDoc,
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.1.0/firebase-firestore.js";


// Firebase configuration

const firebaseConfig = {
    apiKey: "AIzaSyBnubwVb0GHZo6Lr7fMMj54kgn2wdBIbTQ",
    authDomain: "conceptmap-789d7.firebaseapp.com",
    projectId: "conceptmap-789d7",
    storageBucket: "conceptmap-789d7.firebasestorage.app",
    messagingSenderId: "725869340103",
    appId: "1:725869340103:web:aa3a0cd634c67abdc525e2"
};


// Initialize Firebase

const app = initializeApp(firebaseConfig);


// Authentication

const auth = getAuth(app);


// Database

const db = getFirestore(app);


// Keep login active across browser visits

const firebaseReady = setPersistence(
    auth,
    browserLocalPersistence
);


export {
    app,
    auth,
    db,
    firebaseReady,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    updateProfile,
    doc,
    getDoc,
    setDoc,
    updateDoc,
    collection,
    addDoc,
    serverTimestamp
};
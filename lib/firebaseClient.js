import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAAfkTpGrNVbvNODVpEVc-LcgyGId8mKOI",
    authDomain: "portfolio-e1362.firebaseapp.com",
    projectId: "portfolio-e1362",
    storageBucket: "portfolio-e1362.firebasestorage.app",
    messagingSenderId: "806720147833",
    appId: "1:806720147833:web:98713d77f9340006409fa8"
};

// Initialize Firebase (safe to call multiple times)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { app, db };

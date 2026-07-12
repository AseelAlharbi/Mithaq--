import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyBTWojP0xsm6g3_g0i3q6KglRP53dPlGak",
  authDomain: "mithaq-c796b.firebaseapp.com",
  projectId: "mithaq-c796b",
  storageBucket: "mithaq-c796b.firebasestorage.app",
  messagingSenderId: "331587859710",
  appId: "1:331587859710:web:c23f317aa3d0e0cc41a1af",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
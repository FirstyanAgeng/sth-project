import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// 1. Mengambil data dari file .env.local
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyBJhNmAE9DYRflDjfBECaN4m08Di0dcnr4",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "teste-784d0.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "teste-784d0",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "teste-784d0.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "653511071016",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:653511071016:web:ae86ea094f1ba67b492c1d",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-SL3C6F0D12",
};

let app;
let auth;

// 2. Cek apakah ini berjalan di Browser (Client) atau Server (Next.js SSR)
if (typeof window !== "undefined") {
  // --- CLIENT SIDE ---
  // Inisialisasi Firebase App
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApp();
  }
  // Jalankan Auth HANYA jika di client side dan API Key tersedia
  auth = getAuth(app);
  
} else {
  // --- SERVER SIDE ---
  // Inisialisasi Firebase App untuk keperluan server jika dibutuhkan
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApp();
  }
  
  // Server-side: create a minimal auth object
  // Firebase Auth doesn't work on server, but we need the types
  // Kita buat object kosong agar tipe datanya tidak error saat di-import
  auth = {} as any; 
}

export { app, auth };
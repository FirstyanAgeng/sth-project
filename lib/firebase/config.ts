import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// 1. Ambil konfigurasi dari env vars (lebih aman dan fleksibel for dev/prod)
const firebaseConfig = {
  apiKey:
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||
    "AIzaSyBJhNmAE9DYRflDjfBECaN4m08Di0dcnr4",
  authDomain:
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ||
    "teste-784d0.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "teste-784d0",
  // use the common default bucket host if not provided
  storageBucket:
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ||
    "teste-784d0.appspot.com",
  messagingSenderId:
    process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "653511071016",
  appId:
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID ||
    "1:653511071016:web:ae86ea094f1ba67b492c1d",
  measurementId:
    process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-SL3C6F0D12",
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
  // Basic client-side validation to produce clearer errors during development
  const missing: string[] = [];
  if (!firebaseConfig.apiKey) missing.push("NEXT_PUBLIC_FIREBASE_API_KEY");
  if (!firebaseConfig.authDomain)
    missing.push("NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN");
  if (missing.length) {
    // eslint-disable-next-line no-console
    console.error(
      "Firebase client config missing environment variables:",
      missing.join(", "),
      "\nSet them in .env.local and restart the dev server. Also ensure your Firebase project 'Authorized domains' includes your app origin (e.g. localhost:3000).",
    );
    // Do not initialize Auth when critical config is missing to avoid
    // Firebase throwing `auth/configuration-not-found` errors in console.
    auth = null as any;
  } else {
    // Jalankan Auth HANYA jika di client side dan API Key + authDomain tersedia
    try {
      auth = getAuth(app);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error("Failed to initialize Firebase Auth:", e);
      auth = null as any;
    }
  }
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

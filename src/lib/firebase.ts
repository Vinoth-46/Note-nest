import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// Optional: Analytics (conditionally imported to avoid SSR issues)
let analytics: any;

const firebaseConfig = {
  apiKey: "AIzaSyDYR7QU9Y00DDE1VA79ycgQRMTaDARavzw",
  authDomain: "notenest-9a02d.firebaseapp.com",
  projectId: "notenest-9a02d",
  storageBucket: "notenest-9a02d.appspot.com", // ✅ Fixed here
  messagingSenderId: "911112257627",
  appId: "1:911112257627:web:e7eeb96b2e710b286dff7e",
  measurementId: "G-KV9XR634CH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Conditionally initialize analytics (only in the browser)
if (typeof window !== "undefined") {
  import("firebase/analytics").then(({ getAnalytics }) => {
    analytics = getAnalytics(app);
  });
}

export { db };

import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getDatabase } from "firebase-admin/database";

if (!getApps().length) {
  try {
    const serviceAccountString = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;
    if (serviceAccountString) {
      const serviceAccount = JSON.parse(serviceAccountString);
      initializeApp({
        credential: cert(serviceAccount),
        databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
      });
    } else {
      console.warn("FIREBASE_SERVICE_ACCOUNT_KEY not set. Firebase Admin not initialized.");
    }
  } catch (error) {
    console.error("Firebase admin initialization error", error);
  }
}

export const dbAdmin = getApps().length > 0 ? getDatabase() : null;

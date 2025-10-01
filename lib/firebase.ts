import Constants from "expo-constants";
import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

const extra = (Constants?.expoConfig?.extra ?? {}) as Record<string, string>;
const env =
  (typeof process !== "undefined"
    ? (process.env as Record<string, string | undefined>)
    : {}) ?? {};

const firebaseConfig = {
  apiKey:
    extra.EXPO_PUBLIC_FIREBASE_API_KEY ||
    env.EXPO_PUBLIC_FIREBASE_API_KEY ||
    "",
  authDomain:
    extra.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ||
    env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ||
    "",
  projectId:
    extra.EXPO_PUBLIC_FIREBASE_PROJECT_ID ||
    env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ||
    "",
  storageBucket:
    extra.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET ||
    env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET ||
    "",
  appId:
    extra.EXPO_PUBLIC_FIREBASE_APP_ID || env.EXPO_PUBLIC_FIREBASE_APP_ID || "",
};

let app: FirebaseApp | null = null;
let auth: Auth | null = null;

if (firebaseConfig.apiKey && firebaseConfig.appId) {
  app = getApps()[0] ?? initializeApp(firebaseConfig);
  // Temporary: use default in-memory persistence to unblock bundling.
  // We'll switch to React Native persistence once module resolution is stable.
  auth = getAuth(app);
} else {
  if (__DEV__) {
    console.warn(
      "Firebase config missing. Please add EXPO_PUBLIC_FIREBASE_* keys to app.json extra or .env(.local)."
    );
  }
}

export { app, auth };

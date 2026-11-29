import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getAuth, connectAuthEmulator } from "firebase/auth";

// Which Firebase project this build talks to. Production is the default, so a plain
// `npm run build` behaves as before; `npm run build:staging` sets REACT_APP_FIREBASE_ENV.
// These web keys are public identifiers, access is controlled by the security rules.
const FIREBASE_CONFIGS = {
  production: {
    apiKey: "AIzaSyDqIaOupyookXUlQzuNGOja_m-vX02qdMc",
    authDomain: "agan-adhigaram.firebaseapp.com",
    projectId: "agan-adhigaram",
    storageBucket: "agan-adhigaram.appspot.com",
    messagingSenderId: "101879593712",
    appId: "1:101879593712:web:d2ba4c76f39375ecc12035",
    measurementId: "G-FTJECBXM60",
  },
  staging: {
    apiKey: "AIzaSyDKHewoU75y89-Pp1wgt_rqbt3jV755zgU",
    authDomain: "agan-adhigaram-staging.firebaseapp.com",
    projectId: "agan-adhigaram-staging",
    storageBucket: "agan-adhigaram-staging.firebasestorage.app",
    messagingSenderId: "988401033196",
    appId: "1:988401033196:web:91362ead7dcabd346beac9",
  },
};

const firebaseEnv = process.env.REACT_APP_FIREBASE_ENV || "production";
const firebaseConfig = FIREBASE_CONFIGS[firebaseEnv];
if (!firebaseConfig) {
  throw new Error(`Unknown REACT_APP_FIREBASE_ENV "${firebaseEnv}"`);
}

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);

// local testing - set REACT_APP_USE_EMULATOR=true in .env.development.local and
// run the firebase emulators from the backend repo, so production data is not touched
const useEmulator = process.env.REACT_APP_USE_EMULATOR === "true";

if (useEmulator) {
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
  connectAuthEmulator(auth, "http://127.0.0.1:9099");
}

const FUNCTIONS_BASE_URL = useEmulator
  ? `http://127.0.0.1:5001/${firebaseConfig.projectId}/us-central1`
  : `https://us-central1-${firebaseConfig.projectId}.cloudfunctions.net`;

export { db, auth, FUNCTIONS_BASE_URL, firebaseEnv };

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDJWrj5AHUGlVjL3YIjTMsq7kSux5JwSzE",
  authDomain: "mentoracademic.firebaseapp.com",
  projectId: "mentoracademic",
  storageBucket: "mentoracademic.firebasestorage.app",
  messagingSenderId: "273155811740",
  appId: "1:273155811740:web:783d0a6a85adaa3faec059",
  measurementId: "G-N0N6DJ4DCV"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app)

const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };

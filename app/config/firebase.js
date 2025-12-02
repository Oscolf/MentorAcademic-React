import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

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

export const db = getFirestore(app);
export { app };

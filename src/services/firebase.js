import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyDXG90B-aLxyAVNrhH8p3U9VNAGbcGMIHA",
    authDomain: "zamzoom-d7f16.firebaseapp.com",
    projectId: "zamzoom-d7f16",
    storageBucket: "zamzoom-d7f16.firebasestorage.app",
    messagingSenderId: "249780226854",
    appId: "1:249780226854:web:cf3fb69d6497cecb7b8fe7",
    measurementId: "G-TLKB09MN9N"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const analytics = getAnalytics(app);

export default app;

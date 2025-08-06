import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDYloJJ1ZGctqEM0BB58Zj0o9-HAZql_mg",
    authDomain: "nibras-edu-platform.firebaseapp.com",
    projectId: "nibras-edu-platform",
    storageBucket: "nibras-edu-platform.firebasestorage.app",
    messagingSenderId: "978169730033",
    appId: "1:978169730033:web:322adafd9e5fae89282a50",
    measurementId: "G-PDXL1S3DPL"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
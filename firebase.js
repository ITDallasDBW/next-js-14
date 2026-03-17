// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJzRj2fqT9A_0ubvrwLFzMUjo-EWPnass",
  authDomain: "next14-cc-bcf7e.firebaseapp.com",
  projectId: "next14-cc-bcf7e",
  storageBucket: "next14-cc-bcf7e.firebasestorage.app",
  messagingSenderId: "765912914601",
  appId: "1:765912914601:web:aa6b0cc7ddac4143e0e7b8",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

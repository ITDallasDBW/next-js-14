// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBuUihBkn4wSlf-BTi1ma4msIq0YJK7QoU",
  authDomain: "next14-cc-6b4d5.firebaseapp.com",
  projectId: "next14-cc-6b4d5",
  storageBucket: "next14-cc-6b4d5.firebasestorage.app",
  messagingSenderId: "760220995523",
  appId: "1:760220995523:web:36727b22fbd24870b67776",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

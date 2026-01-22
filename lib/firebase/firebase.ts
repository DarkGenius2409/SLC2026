// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDOc2ysWWLBzZjVH5sXYwIJmd2Znywnnhg",
  authDomain: "fbla202.firebaseapp.com",
  projectId: "fbla202",
  storageBucket: "fbla202.firebasestorage.app",
  messagingSenderId: "711290336712",
  appId: "1:711290336712:web:e45fc3cd832fe010357cfd",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Firestore and get a reference to the service
export const db = getFirestore(app);

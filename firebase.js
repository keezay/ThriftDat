import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getAuth
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {    
  apiKey: "AIzaSyAD1KmAviB-s4-ObiDi6gJIxXai3ko8HKU",
  authDomain: "thriftdat-865ec.firebaseapp.com",
  projectId: "thriftdat-865ec",
  storageBucket: "thriftdat-865ec.firebasestorage.app",
  messagingSenderId: "31503928483",
  appId: "1:31503928483:web:60ea36592761b901484316"
};


export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
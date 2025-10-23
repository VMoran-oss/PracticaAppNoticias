// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC8RdG5YflFcVL4RdDDhurS1kp0Ene7RsA",
  authDomain: "appnoticias-18d4b.firebaseapp.com",
  projectId: "appnoticias-18d4b",
  storageBucket: "appnoticias-18d4b.firebasestorage.app",
  messagingSenderId: "227548895491",
  appId: "1:227548895491:web:238ab7201f6bd317407136"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Inicializar y exportar servicios
export const auth = getAuth(app);  // autenticar
export const db = getFirestore(app); // base de datos
export const storage = getStorage(app); // archivos
export { app };


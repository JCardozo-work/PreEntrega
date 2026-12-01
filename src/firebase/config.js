import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore/lite";

const firebaseConfig = {
    apiKey: "AIzaSyBMf4G1I1gzxsVZu03qSZvwqpZPV0U1PGA",
    authDomain: "el-pique-26.firebaseapp.com",
    projectId: "el-pique-26",
    storageBucket: "el-pique-26.firebasestorage.app",
    messagingSenderId: "106613451827",
    appId: "1:106613451827:web:fad8f0a3b1ca7f23094746",
    measurementId: "G-KX79D31NVG"
  };

//Permite saber si todavía falta pegar la configuración
export const isFirebaseConfigured = firebaseConfig.apiKey !== "PEGAR_ACA";

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

//Opcional: usar los emuladores locales de Firebase (VITE_USE_EMULATORS=true)
if (import.meta.env.VITE_USE_EMULATORS === "true") {
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
}

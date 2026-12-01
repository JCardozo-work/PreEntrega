import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore/lite";

/* -------------------------------------------------------------------------- */
/*  Pegá acá el objeto que te da Firebase en:                                  */
/*  Configuración del proyecto → Tus apps → App web → firebaseConfig           */
/*  (estas claves son públicas por diseño, pueden estar en el repo)           */
/* -------------------------------------------------------------------------- */
const firebaseConfig = {
  apiKey: "PEGAR_ACA",
  authDomain: "PEGAR_ACA",
  projectId: "PEGAR_ACA",
  storageBucket: "PEGAR_ACA",
  messagingSenderId: "PEGAR_ACA",
  appId: "PEGAR_ACA",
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

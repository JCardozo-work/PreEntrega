import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
  writeBatch,
} from "firebase/firestore/lite";
import { db, isFirebaseConfigured } from "../firebase/config";

const productosRef = collection(db, "productos");

//Antes de hablar con Firebase, avisamos si falta la configuración
const checkConfig = () => {
  if (!isFirebaseConfigured) {
    throw new Error(
      "Falta configurar Firebase: completá src/firebase/config.js con los datos de tu proyecto.",
    );
  }
};

//Convierte un documento de Firestore en un objeto con su id
const toProducto = (snapshot) => ({ id: snapshot.id, ...snapshot.data() });

/* --------------------------------- LECTURA -------------------------------- */
export const getProductos = async () => {
  checkConfig();
  const snapshot = await getDocs(productosRef);
  return snapshot.docs
    .map(toProducto)
    .sort((a, b) => a.name.localeCompare(b.name, "es"));
};

export const getProducto = async (id) => {
  checkConfig();
  const snapshot = await getDoc(doc(db, "productos", id));
  if (!snapshot.exists()) throw new Error("Producto no encontrado");
  return toProducto(snapshot);
};

/* --------------------------------- ESCRITURA ------------------------------ */
export const createProducto = async (producto) => {
  checkConfig();
  const ref = await addDoc(productosRef, producto);
  return ref.id;
};

export const updateProducto = async (id, producto) => {
  checkConfig();
  await updateDoc(doc(db, "productos", id), producto);
};

export const deleteProducto = async (id) => {
  checkConfig();
  await deleteDoc(doc(db, "productos", id));
};

//Sube el catálogo inicial de public/data/productos.json (se usa una sola vez)
export const seedProductos = async () => {
  checkConfig();
  const res = await fetch("/data/productos.json");
  if (!res.ok) throw new Error("No se pudo leer el catálogo inicial");
  const productos = await res.json();

  const batch = writeBatch(db);
  productos.forEach((producto) => batch.set(doc(productosRef), producto));
  await batch.commit();
  return productos.length;
};

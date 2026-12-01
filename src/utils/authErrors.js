//Traduce los códigos de error de Firebase Authentication a mensajes claros
const MESSAGES = {
  "auth/invalid-credential": "El email o la contraseña no son correctos.",
  "auth/invalid-email": "El email no tiene un formato válido.",
  "auth/user-not-found": "No existe una cuenta con ese email.",
  "auth/wrong-password": "La contraseña no es correcta.",
  "auth/email-already-in-use": "Ya existe una cuenta con ese email.",
  "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
  "auth/too-many-requests": "Demasiados intentos. Probá de nuevo en unos minutos.",
  "auth/network-request-failed": "No hay conexión. Revisá tu internet.",
};

export const getAuthErrorMessage = (error) =>
  MESSAGES[error.code] ?? error.message ?? "Ocurrió un error inesperado.";

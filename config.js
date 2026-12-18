// Configuración de Firebase para el inicio de sesión y guardar pacientes en la nube.
// Mientras esté en null, la aplicación funciona sin cuentas y guarda los pacientes
// solo en el navegador de este ordenador.
// Para activar las cuentas, sustituye null por la configuración que te da Firebase
// (Configuración del proyecto > Tus apps > Web), por ejemplo:
// window.FIREBASE_CONFIG = {
//   apiKey: "...",
//   authDomain: "tu-proyecto.firebaseapp.com",
//   projectId: "tu-proyecto",
//   storageBucket: "tu-proyecto.appspot.com",
//   messagingSenderId: "...",
//   appId: "..."
// };
window.FIREBASE_CONFIG = null;

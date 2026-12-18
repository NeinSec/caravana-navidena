// ============================================================
//  Caravana Navideña en vivo — configuración
//  1) Pega aquí la configuración web de tu proyecto Firebase
//     (Consola Firebase → Configuración del proyecto → Tus apps → Web → firebaseConfig)
//  2) Escribe el correo de la cuenta que transmite desde el carro
// ============================================================
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBoKm2oPTifJmat9p2w1WFpuq8y_yFHpfw",
  authDomain: "aqueous-cargo-143214.firebaseapp.com",
  databaseURL: "https://aqueous-cargo-143214-default-rtdb.firebaseio.com",
  projectId: "aqueous-cargo-143214",
  storageBucket: "aqueous-cargo-143214.firebasestorage.app",
  messagingSenderId: "998391325315",
  appId: "1:998391325315:web:6286d98c85f0cc87c1f1b6"
};

// Cuenta (Authentication → Email/contraseña) que usará el celular del carro
window.CORREO_TRANSMISOR = "caravana@lapintana.cl";

// Segundos sin señal para mostrar "buscando señal"
window.SEGUNDOS_SIN_SENAL = 90;

// Mapa base (opcional). Por defecto usa OpenStreetMap.
// window.TILES_URL = 'https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png';

// Konfigurasi Firebase Anda
const firebaseConfig = {
  apiKey: "AIzaSyBSM9l7pAitihYTdzCy0YwgKvsfNlO0exg",
  authDomain: "input-data-mahasiswa-72c8a.firebaseapp.com",
  projectId: "input-data-mahasiswa-72c8a",
  storageBucket: "input-data-mahasiswa-72c8a.firebasestorage.app",
  messagingSenderId: "496345690615",
  appId: "1:496345690615:web:f5ca2b402b2dd37a3abef2"
};

// Inisialisasi Firebase
firebase.initializeApp(firebaseConfig);

// Ekspor instance Firestore untuk digunakan di logic.js
const db = firebase.firestore();

// Console log hanya untuk debugging (dihapus saat production)
console.log("Firebase initialized and Firestore instance created.");
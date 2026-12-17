// Firebase project settings for accounts and cloud saves.
// Paste the firebaseConfig object from the Firebase console here (Project settings → Your apps).
// These values are public by design: what protects each game are the rules in firestore.rules.
// While this is null, accounts are off and every game stays in its own browser.
window.FIREBASE_CONFIG =  {
    apiKey: "AIzaSyD4_faFcgDVZlVA0AAH3PQ5HjB35alNdq4",
    authDomain: "questby-34c67.firebaseapp.com",
    projectId: "questby-34c67",
    storageBucket: "questby-34c67.firebasestorage.app",
    messagingSenderId: "248362493388",
    appId: "1:248362493388:web:e9b77179384695e76da969",
    measurementId: "G-HJ1K6MKMEB"
  };

// Web Push key for reminders (Project settings → Cloud Messaging → Web Push certificates → Key pair).
// It is public too. While this is null, reminders only show while the app is open.
window.FIREBASE_VAPID = null;

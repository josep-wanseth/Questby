// Firebase project settings for accounts and cloud saves.
// Paste the firebaseConfig object from the Firebase console here (Project settings → Your apps).
// These values are public by design: what protects each game are the rules in firestore.rules.
// While this is null, accounts are off and every game stays in its own browser.
window.FIREBASE_CONFIG =  {
    apiKey: "AIzaSyBVpr0RjH01w87Kqz8m6jjTctHA1xzwtLQ",
    authDomain: "questby-16b10.firebaseapp.com",
    projectId: "questby-16b10",
    storageBucket: "questby-16b10.firebasestorage.app",
    messagingSenderId: "522649636506",
    appId: "1:522649636506:web:4379f902a6e12c4958d923",
    measurementId: "G-233NS8XREH"
  };

// Web Push key for reminders (Project settings → Cloud Messaging → Web Push certificates → Key pair).
// It is public too. While this is null, reminders only show while the app is open.
window.FIREBASE_VAPID = null;

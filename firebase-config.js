// Firebase project settings for accounts and cloud saves.
// Paste the firebaseConfig object from the Firebase console here (Project settings → Your apps).
// These values are public by design: what protects each game are the rules in firestore.rules.
// While this is null, accounts are off and every game stays in its own browser.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCsWfSe3inPrxZxrr27Z6imA_kPM9WPPT4",
  authDomain: "questby-716a1.firebaseapp.com",
  projectId: "questby-716a1",
  storageBucket: "questby-716a1.firebasestorage.app",
  messagingSenderId: "507360626534",
  appId: "1:507360626534:web:61957f00e9f51056b7eaa7"
};

// Web Push key for reminders (Project settings → Cloud Messaging → Web Push certificates → Key pair).
// It is public too. While this is null, reminders only show while the app is open.
// Google sign-in client ID (Authentication → Sign-in method → Google → Web SDK configuration → Web client ID).
// Public too. With it, Google sign-in uses Google's own account picker, which also works in the installed app.
window.GOOGLE_CLIENT_ID = "507360626534-u510tfk9l6ohd0og1620u89egdl4ibub.apps.googleusercontent.com";

// The user ID of whoever makes Questby: only that account sees the maker's tools in Settings.
// It only changes that account's own game; the rules in firestore.rules still apply.
window.QB_MAKER = "WLRy1mX8MHe8wPOOjOob1MSSEKJ2";

window.FIREBASE_VAPID = "BHB-REUFJ8lbv4SfCtG1R25M1I1MLmAmONg9Zkn6mEkA61FZbHhvh43E5OzCWRRXaKViyZFNlzc-yg9nZFUKwBs";

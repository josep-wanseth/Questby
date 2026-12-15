// Firebase project settings for accounts and cloud saves.
// Paste the firebaseConfig object from the Firebase console here (Project settings → Your apps).
// These values are public by design: what protects each game are the rules in firestore.rules.
// While this is null, accounts are off and every game stays in its own browser.
window.FIREBASE_CONFIG = null;

// Web Push key for reminders (Project settings → Cloud Messaging → Web Push certificates → Key pair).
// It is public too. While this is null, reminders only show while the app is open.
window.FIREBASE_VAPID = null;

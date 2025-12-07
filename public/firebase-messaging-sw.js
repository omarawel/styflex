// This file should be in the public directory

importScripts('https://www.gstatic.com/firebasejs/9.15.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.15.0/firebase-messaging-compat.js');

// IMPORTANT: Replace with your app's Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyAkNYS2TUA7smC_th4ztBF5X234Hk7DYbU",
  authDomain: "styflex-k6rxn.firebaseapp.com",
  projectId: "styflex-k6rxn",
  storageBucket: "styflex-k6rxn.appspot.com",
  messagingSenderId: "323022740972",
  appId: "1:323022740972:web:6b3135a2c0a4df8c6cb4c9"
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/icon-192x192.png' // Make sure you have an icon in your public folder
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

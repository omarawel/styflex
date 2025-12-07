'use client';

import { useEffect, useState } from 'react';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';
import { app, db } from '@/lib/firebase/config';
import { useAuth } from '@/context/auth-context';
import { doc, setDoc } from 'firebase/firestore';

const useFcm = () => {
  const { user } = useAuth();
  const [fcmToken, setFcmToken] = useState<string | null>(null);

  useEffect(() => {
    const retrieveToken = async () => {
      if (typeof window !== 'undefined' && 'serviceWorker' in navigator && user) {
        try {
          const messaging = getMessaging(app);

          // Request notification permission
          const permission = await Notification.requestPermission();
          if (permission !== 'granted') {
            console.log('Notification permission not granted.');
            return;
          }

          // Get the token
          const currentToken = await getToken(messaging, {
            vapidKey: 'BKKiztwJ9Uu2Gr47ITl90CxdxrZGhum0prlksfz6-TFna5mBe1thMyM8p-VQDREsbpbSba6aIRCpzTDnNsC_JZ4',
          });
          
          if (currentToken) {
            setFcmToken(currentToken);
            // Save the token to Firestore
            const tokenRef = doc(db, `users/${user.uid}/fcmTokens`, currentToken);
            await setDoc(tokenRef, {
              token: currentToken,
              createdAt: new Date(),
              ua: navigator.userAgent
            });
            console.log('FCM token saved to Firestore:', currentToken);
          } else {
            console.log('No registration token available. Request permission to generate one.');
          }

        } catch (error) {
          console.error('An error occurred while retrieving token. ', error);
        }
      }
    };

    retrieveToken();

    // Handle foreground messages
    const messaging = getMessaging(app);
    const unsubscribe = onMessage(messaging, (payload) => {
      console.log('Foreground message received.', payload);
      // You can display a toast notification here
      // For example, using the useToast hook
    });

    return () => {
      unsubscribe();
    };

  }, [user]);

  return { fcmToken };
};

export default useFcm;

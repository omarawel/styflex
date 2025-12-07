import * as functions from "firebase-functions";
import * as admin from "firebase-admin";

// Initialize Firebase Admin SDK
admin.initializeApp();

const db = admin.firestore();

/**
 * Sends a push notification to a user when a new notification document is created.
 */
export const onNotificationCreated = functions.region("europe-west1").firestore
  .document("users/{userId}/notifications/{notificationId}")
  .onCreate(async (snapshot, context) => {
    const { userId } = context.params;
    const notificationData = snapshot.data();

    if (!notificationData) {
      console.log("No data in the notification document.");
      return;
    }

    // 1. Get the user's FCM tokens
    const tokensSnapshot = await db
      .collection("users")
      .doc(userId)
      .collection("fcmTokens")
      .get();

    if (tokensSnapshot.empty) {
      console.log(`No FCM tokens found for user: ${userId}`);
      return;
    }

    const tokens = tokensSnapshot.docs.map((doc) => doc.id);

    // 2. Construct the push notification payload
    const payload = {
      notification: {
        title: notificationData.title || "New Notification",
        body: notificationData.description || "You have a new message.",
        icon: "/icon-192x192.png", // Optional: path to an icon
      },
    };

    // 3. Send the message to the user's devices
    try {
      const response = await admin.messaging().sendToDevice(tokens, payload);
      console.log(`Successfully sent message to user ${userId}.`, response);

      // Optional: Clean up invalid tokens
      const tokensToRemove: Promise<any>[] = [];
      response.results.forEach((result, index) => {
        const error = result.error;
        if (error) {
          console.error(
            `Failed to send notification to token: ${tokens[index]}`,
            error
          );
          if (
            error.code === "messaging/invalid-registration-token" ||
            error.code === "messaging/registration-token-not-registered"
          ) {
            tokensToRemove.push(
              db
                .collection("users")
                .doc(userId)
                .collection("fcmTokens")
                .doc(tokens[index])
                .delete()
            );
          }
        }
      });
      
      return Promise.all(tokensToRemove);

    } catch (error) {
      console.error(`Error sending message to user ${userId}:`, error);
    }
  });

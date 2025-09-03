'use server';

import {
  collection,
  addDoc,
  serverTimestamp,
  doc,
  runTransaction,
} from 'firebase/firestore';
import { db } from './config';
import { createNotification } from './notification-service';

export interface ReviewData {
  salonId: string;
  bookingId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
}

export async function submitReview(data: ReviewData): Promise<void> {
  const salonRef = doc(db, 'users', data.salonId);
  const reviewRef = doc(collection(db, 'users', data.salonId, 'reviews'));
  const bookingRef = doc(db, 'bookings', data.bookingId);

  try {
    await runTransaction(db, async (transaction) => {
      const salonDoc = await transaction.get(salonRef);
      if (!salonDoc.exists()) {
        throw 'Salon not found!';
      }

      const salonData = salonDoc.data();
      const currentRating = salonData.averageRating || 0;
      const currentCount = salonData.reviewCount || 0;

      const newCount = currentCount + 1;
      const newAverage = (currentRating * currentCount + data.rating) / newCount;

      // Add the new review
      transaction.set(reviewRef, {
        ...data,
        createdAt: serverTimestamp(),
      });

      // Update the aggregated rating on the salon's profile
      transaction.update(salonRef, {
        averageRating: newAverage,
        reviewCount: newCount,
      });

      // Mark the booking as reviewed
      transaction.update(bookingRef, {
        isReviewed: true,
      });
    });

    // After the transaction is successful, create a notification
    await createNotification(data.salonId, {
        type: 'new_review',
        title: 'Neue Bewertung erhalten!',
        description: `${data.userName} hat Ihnen eine ${data.rating}-Sterne-Bewertung hinterlassen.`
    });


  } catch (error) {
    console.error('Error submitting review:', error);
    throw new Error('Could not submit review.');
  }
}

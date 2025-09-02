'use server';

import {
  collection,
  addDoc,
  serverTimestamp,
  doc,
  runTransaction,
  Timestamp,
  query,
  where,
  getDocs,
} from 'firebase/firestore';
import { db } from './config';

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
  } catch (error) {
    console.error('Error submitting review:', error);
    throw new Error('Could not submit review.');
  }
}

// Check if a user has already reviewed a specific booking
export async function hasUserReviewedBooking(userId: string, bookingId: string): Promise<boolean> {
    const bookingRef = doc(db, 'bookings', bookingId);
    const bookingSnap = await getDoc(bookingRef);
    if (bookingSnap.exists() && bookingSnap.data().userId === userId) {
        return bookingSnap.data().isReviewed === true;
    }
    // If booking doesn't exist or doesn't belong to the user, they can't review it.
    return true; 
}

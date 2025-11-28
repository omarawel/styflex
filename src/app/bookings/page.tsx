'use client';

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Tag, Star, Trash2 } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot, orderBy, type Timestamp, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ReviewForm } from "@/components/styflex/review-form";
import { useToast } from "@/hooks/use-toast";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

interface Booking {
  id: string;
  salon: string;
  salonId: string;
  services: string[];
  date: Timestamp;
  time: string;
  isReviewed?: boolean;
  status: 'confirmed' | 'cancelled';
}

export default function BookingsPage() {
  const { user, loading, refreshUser } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoadingBookings, setIsLoadingBookings] = useState(true);
  const [isReviewFormOpen, setIsReviewFormOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const { toast } = useToast();

  const fetchBookings = async () => {
    if (user) {
        setIsLoadingBookings(true);
        const q = query(
          collection(db, "bookings"),
          where("userId", "==", user.uid),
          orderBy("date", "desc")
        );
        
        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const userBookings = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking));
            setBookings(userBookings);
            setIsLoadingBookings(false);
        }, (error) => {
            console.error("Error fetching bookings: ", error);
            setIsLoadingBookings(false);
        });

        return unsubscribe;
    } else if (!loading) {
      setIsLoadingBookings(false);
    }
  };
  
  useEffect(() => {
    const unsubscribe = fetchBookings();
    
    return () => {
        unsubscribe?.then(unsub => unsub?.());
    };
  }, [user, loading]);

  const handleReviewClick = (booking: Booking) => {
    setSelectedBooking(booking);
    setIsReviewFormOpen(true);
  }

  const handleReviewSuccess = () => {
    setIsReviewFormOpen(false);
    // No need to call fetchBookings, onSnapshot will handle it
  }

  const handleCancelBooking = async (bookingId: string) => {
    try {
      const bookingRef = doc(db, "bookings", bookingId);
      await updateDoc(bookingRef, { status: 'cancelled' });
      
      const userSub = user?.subscription;
      if (user && userSub) {
          const userRef = doc(db, 'users', user.uid);
          await updateDoc(userRef, {
              'subscription.remainingServices': userSub.remainingServices + 1
          });
          await refreshUser();
      }

      toast({ title: "Erfolg", description: "Ihr Termin wurde storniert." });
    } catch (error) {
      toast({ title: "Fehler", description: "Ihr Termin konnte nicht storniert werden.", variant: "destructive" });
    }
  };

  if (loading || isLoadingBookings) {
     return (
        <div className="p-4 md:p-8">
             <div className="max-w-3xl mx-auto">
                <Skeleton className="h-8 w-48 mb-8" />
                <div className="space-y-6">
                  {[...Array(3)].map((_, i) => (
                    <Card key={i}>
                      <CardHeader>
                        <Skeleton className="h-6 w-1/2" />
                        <Skeleton className="h-4 w-1/3 mt-2" />
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-5 w-1/2" />
                         <div className="flex justify-end gap-2 mt-4">
                           <Skeleton className="h-10 w-24" />
                           <Skeleton className="h-10 w-24" />
                         </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
            </div>
        </div>
     )
  }

  return (
    <div className="p-4 md:p-8">
        <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Meine Termine</h1>
            
            {!user ? (
                <Card>
                    <CardContent className="p-8">
                        <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-64">
                            <Calendar className="w-16 h-16 mb-6" />
                            <h2 className="text-2xl font-semibold text-foreground mb-2">Termine verwalten</h2>
                            <p className="max-w-sm mb-6">Melde dich an oder registriere dich, um bevorstehende und vergangene Termine zu sehen.</p>
                            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xs">
                                <Button asChild className="w-full">
                                    <Link href="/auth">Anmelden oder registrieren</Link>
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ) : bookings.length === 0 ? (
                <Alert>
                    <Calendar className="h-4 w-4" />
                    <AlertTitle>Keine Termine gefunden</AlertTitle>
                    <AlertDescription>
                        Du hast noch keine Termine gebucht. Finde jetzt deinen nächsten Beauty-Termin!
                         <Button asChild className="mt-4 w-full sm:w-auto">
                            <Link href="/#salons">Salons suchen</Link>
                        </Button>
                    </AlertDescription>
                </Alert>
            ) : (
              <div className="space-y-6">
                {bookings.map(booking => {
                  const bookingDate = new Date(booking.date.seconds * 1000);
                  const isPast = bookingDate < new Date();
                  const isCancelled = booking.status === 'cancelled';
                  
                  return (
                    <Card key={booking.id} className={isCancelled ? "opacity-60" : ""}>
                      <CardHeader>
                        <div className="flex justify-between items-center">
                            <h2 className="text-xl font-bold">{booking.salon}</h2>
                            {isCancelled && <Badge variant="destructive">Storniert</Badge>}
                        </div>
                        <p className="text-muted-foreground">
                            {bookingDate.toLocaleDateString('de-DE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                      </CardHeader>
                      <CardContent className="space-y-3">
                          <div className="flex items-center gap-3 text-sm">
                              <Tag className="w-4 h-4 text-primary" />
                              <span className="font-medium">{booking.services.join(', ')}</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground">
                              <Clock className="w-4 h-4" />
                              <span>{booking.time}</span>
                          </div>
                          <div className="flex justify-end gap-2 mt-4">
                              {isPast && !isCancelled && (
                                booking.isReviewed ? (
                                    <Button variant="outline" disabled>Bewertet</Button>
                                ) : (
                                    <Button variant="outline" onClick={() => handleReviewClick(booking)}>
                                        <Star className="mr-2 h-4 w-4" />
                                        Bewerten
                                    </Button>
                                )
                              )}
                              {!isPast && !isCancelled && (
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="destructive">Stornieren</Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Termin stornieren?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                Sind Sie sicher, dass Sie diesen Termin stornieren möchten? Eine Basisleistung wird Ihrem Konto wieder gutgeschrieben.
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Abbrechen</AlertDialogCancel>
                                            <AlertDialogAction onClick={() => handleCancelBooking(booking.id)}>Stornierung bestätigen</AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                              )}
                          </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}
        </div>
        
        {selectedBooking && user && (
            <ReviewForm
                isOpen={isReviewFormOpen}
                setIsOpen={setIsReviewFormOpen}
                booking={selectedBooking}
                user={user}
                onSuccess={handleReviewSuccess}
            />
        )}
    </div>
  );
}

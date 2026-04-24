'use client';

import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth, type AuthUser } from "@/context/auth-context";
import { submitReview } from "@/lib/firebase/review-service";
import { useRouter, useParams } from "next/navigation";
import { getDoc, doc, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

interface Booking {
  id: string;
  salon: string;
  salonId: string;
}

function ReviewPageLoader() {
    return (
        <div className="p-4 md:p-8">
            <Card className="max-w-xl mx-auto">
                <CardHeader>
                    <Skeleton className="h-8 w-2/3" />
                    <Skeleton className="h-4 w-1/2 mt-2" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-10 w-1/2" />
                    </div>
                     <div className="space-y-2">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-24 w-full" />
                    </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                    <Skeleton className="h-10 w-24" />
                    <Skeleton className="h-10 w-32" />
                </CardFooter>
            </Card>
        </div>
    );
}

export default function ReviewPage() {
    const { user } = useAuth();
    const router = useRouter();
    const params = useParams();
    const bookingId = params.id as string;
    const { toast } = useToast();
    
    const [booking, setBooking] = useState<Booking | null>(null);
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    useEffect(() => {
        if (!bookingId) return;

        const fetchBooking = async () => {
            setIsLoading(true);
            try {
                const bookingDocRef = doc(db, "bookings", bookingId);
                const bookingSnap = await getDoc(bookingDocRef);
                if (bookingSnap.exists()) {
                    setBooking({ id: bookingSnap.id, ...bookingSnap.data() } as Booking);
                } else {
                    toast({ title: "Fehler", description: "Buchung nicht gefunden.", variant: "destructive" });
                    router.push("/bookings");
                }
            } catch (error) {
                toast({ title: "Fehler", description: "Buchung konnte nicht geladen werden.", variant: "destructive" });
            } finally {
                setIsLoading(false);
            }
        };

        fetchBooking();
    }, [bookingId, router, toast]);


    const handleSubmit = async () => {
        if (rating === 0) {
            toast({ title: "Fehler", description: "Bitte geben Sie eine Sternebewertung ab.", variant: "destructive" });
            return;
        }
        if (!user || !booking) return;

        setIsSubmitting(true);
        try {
            await submitReview({
                salonId: booking.salonId,
                bookingId: booking.id,
                userId: user.uid,
                userName: user.name || user.email || "Anonym",
                rating,
                comment,
            });
            toast({ title: "Erfolg", description: "Vielen Dank für Ihre Bewertung!" });
            router.push('/bookings');
        } catch (error) {
             toast({ title: "Fehler", description: "Bewertung konnte nicht übermittelt werden.", variant: "destructive" });
        } finally {
            setIsSubmitting(false);
        }
    };
    
    if (isLoading) {
        return <ReviewPageLoader />;
    }
    
    if (!booking) {
        return null; // Or some other error component
    }

    return (
        <div className="p-4 md:p-8">
            <Card className="max-w-xl mx-auto">
                <CardHeader>
                    <CardTitle>Bewerten Sie Ihren Besuch bei {booking.salon}</CardTitle>
                    <CardDescription>
                        Ihre Meinung hilft anderen Kunden und dem Salon, sich zu verbessern.
                    </CardDescription>
                </CardHeader>
                <CardContent className="py-4 space-y-4">
                    <div className="space-y-2">
                        <Label>Gesamtbewertung</Label>
                         <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    className={cn(
                                        "w-8 h-8 cursor-pointer transition-colors",
                                        (hoverRating >= star || rating >= star)
                                            ? "text-yellow-500 fill-yellow-500"
                                            : "text-muted-foreground"
                                    )}
                                    onMouseEnter={() => setHoverRating(star)}
                                    onMouseLeave={() => setHoverRating(0)}
                                    onClick={() => setRating(star)}
                                />
                            ))}
                        </div>
                    </div>
                    <div className="space-y-2">
                         <Label htmlFor="comment">Kommentar (optional)</Label>
                         <Textarea 
                            id="comment"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Wie war Ihre Erfahrung?"
                            rows={5}
                        />
                    </div>
                </CardContent>
                <CardFooter className="justify-end gap-2">
                     <Button type="button" variant="ghost" asChild>
                        <Link href="/bookings">Abbrechen</Link>
                     </Button>
                     <Button onClick={handleSubmit} disabled={isSubmitting}>
                        {isSubmitting ? "Wird gesendet..." : "Bewertung absenden"}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}

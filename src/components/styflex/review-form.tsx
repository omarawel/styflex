
'use client';

import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AuthUser } from "@/context/auth-context";
import { submitReview } from "@/lib/firebase/review-service";

interface ReviewFormProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    booking: { id: string, salon: string, salonId: string };
    user: AuthUser;
    onSuccess: () => void;
}

export function ReviewForm({ isOpen, setIsOpen, booking, user, onSuccess }: ReviewFormProps) {
    const { toast } = useToast();
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async () => {
        if (rating === 0) {
            toast({ title: "Fehler", description: "Bitte geben Sie eine Sternebewertung ab.", variant: "destructive" });
            return;
        }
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
            onSuccess();
        } catch (error) {
             toast({ title: "Fehler", description: "Bewertung konnte nicht übermittelt werden.", variant: "destructive" });
        } finally {
            setIsSubmitting(false);
        }
    };


    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Bewerten Sie Ihren Besuch bei {booking.salon}</DialogTitle>
                    <DialogDescription>
                        Ihre Meinung hilft anderen Kunden und dem Salon, sich zu verbessern.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4">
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
                        />
                    </div>
                </div>
                <DialogFooter>
                     <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>Abbrechen</Button>
                     <Button onClick={handleSubmit} disabled={isSubmitting}>
                        {isSubmitting ? "Wird gesendet..." : "Bewertung absenden"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

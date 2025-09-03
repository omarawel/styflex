

'use client';

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Check, User, Calendar as CalendarIcon, Clock, CheckCircle } from "lucide-react";
import { useAuth } from '@/context/auth-context';
import { collection, addDoc, serverTimestamp, doc, runTransaction } from "firebase/firestore";
import { db } from '@/lib/firebase/config';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { createNotification } from '@/lib/firebase/notification-service';

export type BookingState = {
  salon: string;
  salonId: string;
  services: { name: string, type: 'base' | 'extra', price: number }[]; // Updated service structure
  step: number;
  selectedServices: { name: string, type: 'base' | 'extra', price: number }[];
  selectedDate: Date | null;
  selectedTime: string | null;
};

function BookingProgressBar({ step }: { step: number }) {
    const { t } = useLanguage();
    const steps = [
        { name: t('bookingStep1'), icon: <User className="w-4 h-4" /> },
        { name: t('bookingStep2'), icon: <CalendarIcon className="w-4 h-4" /> },
        { name: t('bookingStep3'), icon: <Clock className="w-4 h-4" /> },
        { name: t('bookingStep4'), icon: <Check className="w-4 h-4" /> },
    ];

    return (
        <div className="flex items-center w-full mb-12">
            {steps.map((item, index) => (
                <React.Fragment key={item.name}>
                    <div className="flex flex-col items-center">
                        <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                                step > index ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                            }`}
                        >
                            {step > index + 1 ? <CheckCircle className="w-5 h-5" /> : item.icon}
                        </div>
                        <p className={`mt-2 text-xs text-center font-medium ${step >= index + 1 ? 'text-foreground' : 'text-muted-foreground'}`}>{item.name}</p>
                    </div>
                    {index < steps.length - 1 && (
                        <div className={`flex-1 h-1 transition-colors duration-300 mx-2 ${step > index + 1 ? 'bg-primary' : 'bg-muted'}`}></div>
                    )}
                </React.Fragment>
            ))}
        </div>
    );
}

export function BookingFlow({ booking, setBooking }: { booking: BookingState; setBooking: (state: BookingState | null) => void; }) {
    const { t } = useLanguage();
    const { user, loading: authLoading } = useAuth();
    const { toast } = useToast();
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isCheckingAuth, setIsCheckingAuth] = useState(false);
    const [showUpgradeAlert, setShowUpgradeAlert] = useState(false);
    
    const handleToggleService = (service: { name: string, type: 'base' | 'extra', price: number }) => {
        const isSelected = booking.selectedServices.some(s => s.name === service.name);
        const newSelectedServices = isSelected
            ? booking.selectedServices.filter(s => s.name !== service.name)
            : [...booking.selectedServices, service];
        setBooking({ ...booking, selectedServices: newSelectedServices });
    };

    const handleNextStep = () => {
        setBooking({ ...booking, step: booking.step + 1 });
    };

    const handleDateSelect = (date: Date | undefined) => {
        if (!date) return;
        setBooking({ ...booking, selectedDate: date, step: 3 });
    };

    const handleTimeSelect = (time: string) => {
        setBooking({ ...booking, selectedTime: time, step: 4 });
    };

    const calculateTotal = () => {
        if (!user || !user.subscription) return { total: 0, discount: 0 };

        const plan = user.subscription.plan;
        let discountPercent = 0;
        if (plan === 'basic') discountPercent = 0.10;
        if (plan === 'premium') discountPercent = 0.15;
        if (plan === 'pro') discountPercent = 0.20;
        
        const extraServices = booking.selectedServices.filter(s => s.type === 'extra');
        const total = extraServices.reduce((acc, service) => acc + service.price, 0);
        const discount = total * discountPercent;
        
        return { total, discount, finalTotal: total - discount };
    }
    
    const handleConfirmBooking = async () => {
        setIsCheckingAuth(true);

        if (authLoading) {
            await new Promise(resolve => setTimeout(resolve, 500));
        }

        const currentUser = useAuth.getState().user;

        if (!currentUser) {
            toast({
                title: "Anmeldung erforderlich",
                description: "Bitte melden Sie sich an, um einen Termin zu buchen.",
                variant: "destructive",
            });
            router.push('/auth');
            setIsCheckingAuth(false);
            return;
        }

        setIsCheckingAuth(false);

        if (!booking.selectedDate || !booking.selectedTime || booking.selectedServices.length === 0) {
            toast({ title: "Fehlende Informationen", description: "Bitte füllen Sie alle Felder aus.", variant: "destructive" });
            return;
        }

        const baseServicesCount = booking.selectedServices.filter(s => s.type === 'base').length;
        const userSub = currentUser.subscription;
        if (!userSub || userSub.remainingServices < baseServicesCount) {
            setShowUpgradeAlert(true);
            return;
        }

        setIsSubmitting(true);
        try {
            const userSubRef = doc(db, 'users', currentUser.uid);

            await runTransaction(db, async (transaction) => {
                const subDoc = await transaction.get(userSubRef);
                if (!subDoc.exists()) {
                    throw "Benutzerdokument nicht gefunden!";
                }
                const currentRemaining = subDoc.data().subscription?.remainingServices || 0;
                if (currentRemaining < baseServicesCount) {
                    throw "Nicht genügend Leistungen verfügbar.";
                }

                const newRemaining = currentRemaining - baseServicesCount;
                transaction.update(userSubRef, { "subscription.remainingServices": newRemaining });

                const bookingRef = doc(collection(db, "bookings"));
                const { finalTotal } = calculateTotal();

                transaction.set(bookingRef, {
                    userId: currentUser.uid,
                    salon: booking.salon,
                    salonId: booking.salonId,
                    services: booking.selectedServices.map(s => s.name),
                    date: booking.selectedDate,
                    time: booking.selectedTime,
                    status: "confirmed",
                    createdAt: serverTimestamp(),
                    extraServices: booking.selectedServices.filter(s => s.type === 'extra'),
                    totalPaid: finalTotal,
                });
            });

            // Create notification for the salon
            const userName = currentUser.name || currentUser.email?.split('@')[0] || 'Ein Kunde';
            await createNotification(booking.salonId, {
                type: 'new_booking',
                title: 'Neue Buchung!',
                description: `${userName} hat einen Termin für '${booking.selectedServices.map(s => s.name).join(', ')}' am ${booking.selectedDate.toLocaleDateString('de-DE')} um ${booking.selectedTime} Uhr gebucht.`,
            });


            await useAuth.getState().refreshUser(); // Refresh user data in context
            setBooking({ ...booking, step: 5 });

        } catch (error) {
            console.error("Error adding document: ", error);
            toast({ title: "Fehler", description: `Ihre Buchung konnte nicht gespeichert werden: ${error}`, variant: "destructive" });
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetBooking = () => {
        setBooking(null);
    };

    const availableTimes = ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

    const selectedServicesText = booking.selectedServices.map(s => s.name).join(', ');
    const { finalTotal } = calculateTotal();

    const getButtonText = () => {
        if (isCheckingAuth) return "Benutzer wird geprüft...";
        if (isSubmitting) return "Wird gebucht...";
        const priceText = finalTotal > 0 ? `(€${finalTotal.toFixed(2)})` : '';
        return `${t('bookWithBinding')} ${priceText}`;
    }

    return (
        <div id="booking-container" className="mb-16 bg-card rounded-2xl p-4 md:p-8 shadow-lg transition-all duration-500">
            <h3 className="text-2xl font-bold mb-6 text-foreground">{t('bookAppointmentAt')} {booking.salon}</h3>
            
            <BookingProgressBar step={booking.step} />

            {booking.step === 1 && (
                <div>
                    <h4 className="font-bold text-lg mb-4">{t('chooseService')}</h4>
                    <div className="space-y-4">
                        <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-2">Basis-Leistungen (im Abo enthalten)</p>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {booking.services.filter(s => s.type === 'base').map(service => (
                                    <Button 
                                        key={service.name} 
                                        variant={booking.selectedServices.some(s => s.name === service.name) ? 'default' : 'outline'} 
                                        onClick={() => handleToggleService(service)}
                                        className="h-auto whitespace-normal py-2 text-wrap"
                                    >
                                        {service.name}
                                    </Button>
                                ))}
                            </div>
                        </div>
                         <div>
                            <p className="text-sm font-semibold text-muted-foreground mb-2">Zusatzleistungen (rabattiert)</p>
                             <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {booking.services.filter(s => s.type === 'extra').map(service => (
                                    <Button 
                                        key={service.name} 
                                        variant={booking.selectedServices.some(s => s.name === service.name) ? 'default' : 'outline'} 
                                        onClick={() => handleToggleService(service)}
                                        className="h-auto whitespace-normal py-2 text-wrap flex-col"
                                    >
                                        <span>{service.name}</span>
                                        <span className="text-xs opacity-80">€{service.price.toFixed(2)}</span>
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>
                    {booking.selectedServices.length > 0 && (
                        <div className="mt-6 flex justify-end">
                            <Button onClick={handleNextStep}>Weiter</Button>
                        </div>
                    )}
                </div>
            )}
            
            {booking.step === 2 && (
                <div>
                    <h4 className="font-bold text-lg mb-4">{t('chooseDate', { service: selectedServicesText })}</h4>
                    <div className="flex justify-center">
                         <CalendarComponent
                            mode="single"
                            selected={booking.selectedDate || undefined}
                            onSelect={handleDateSelect}
                            disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
                            className="rounded-md border"
                        />
                    </div>
                </div>
            )}

            {booking.step === 3 && (
                <div>
                    <h4 className="font-bold text-lg mb-4">{t('chooseTime', { service: selectedServicesText, date: booking.selectedDate?.toLocaleDateString('de-DE') })}</h4>
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                        {availableTimes.map(time => (
                            <Button key={time} variant="outline" onClick={() => handleTimeSelect(time)}>{time}</Button>
                        ))}
                    </div>
                </div>
            )}

            {booking.step === 4 && (
                <div>
                    <h4 className="font-bold text-lg mb-4">{t('confirmBooking')}</h4>
                    <div className="space-y-2 text-muted-foreground bg-secondary/50 p-4 rounded-lg">
                        <p><strong>{t('salon')}:</strong> {booking.salon}</p>
                        <p><strong>{t('service')}:</strong> {selectedServicesText}</p>
                        <p><strong>{t('date')}:</strong> {booking.selectedDate?.toLocaleDateString('de-DE')}</p>
                        <p><strong>{t('time')}:</strong> {booking.selectedTime}</p>
                        {finalTotal > 0 && <p className="font-bold text-foreground"><strong>Zusätzliche Kosten:</strong> €{finalTotal.toFixed(2)}</p>}
                    </div>
                    <Button className="mt-6 w-full md:w-auto" size="lg" onClick={handleConfirmBooking} disabled={isSubmitting || isCheckingAuth}>
                        {getButtonText()}
                    </Button>
                </div>
            )}

            {booking.step === 5 && (
                <div className="text-center p-4">
                    <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                    <h4 className="font-bold text-2xl text-primary mb-4">{t('bookingSuccessful')}</h4>
                    <p className="text-muted-foreground mb-4">{t('bookingThanks')}</p>
                    <div className="space-y-1 text-muted-foreground bg-secondary/50 p-4 rounded-lg inline-block">
                        <p><strong>{t('salon')}:</strong> {booking.salon}</p>
                        <p><strong>{t('service')}:</strong> {selectedServicesText}</p>
                        <p><strong>{t('date')}:</strong> {booking.selectedDate?.toLocaleDateString('de-DE')}</p>
                        <p><strong>{t('time')}:</strong> {booking.selectedTime}</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
                        <Button className="w-full sm:w-auto" onClick={resetBooking}>{t('newBooking')}</Button>
                        <Button variant="outline" className="w-full sm:w-auto" asChild>
                            <Link href="/bookings">Meine Termine ansehen</Link>
                        </Button>
                    </div>
                </div>
            )}
            
            {booking.step < 5 && (
                 <div className="mt-6 text-center">
                    <Button variant="ghost" onClick={resetBooking}>{t('cancelBooking')}</Button>
                </div>
            )}

             <AlertDialog open={showUpgradeAlert} onOpenChange={setShowUpgradeAlert}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Basisleistungen aufgebraucht</AlertDialogTitle>
                        <AlertDialogDescription>
                            Ihre im Abonnement enthaltenen Basisleistungen für diesen Monat sind erschöpft. Möchten Sie Ihr Abonnement upgraden, um weitere Termine zu buchen?
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Später</AlertDialogCancel>
                        <AlertDialogAction onClick={() => router.push('/dashboard')}>Upgrade</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}

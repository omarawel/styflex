'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import React, { useState } from 'react';
import { useLanguage } from "@/context/language-context";
import { Calendar } from "@/components/ui/calendar";
import { Check, User, Calendar as CalendarIcon, Clock, CheckCircle, Star, Award } from "lucide-react";
import { Badge } from "../ui/badge";

const allSalons = [
  {
    name: "Glam Studio Altstadt",
    badge: "Premium Badge",
    location: "Altstadt, Düsseldorf",
    services: "Haarschnitt, Färben, Maniküre",
    imgSrc: "https://picsum.photos/300/200",
    hint: "modern salon",
    rating: 4.9,
    reviews: 124,
  },
  {
    name: "Chic Salon Oberkassel",
    badge: "Standard Badge",
    location: "Oberkassel, Düsseldorf",
    services: "Bartpflege, Augenbrauenkorrektur",
    imgSrc: "https://picsum.photos/300/201",
    hint: "classy salon",
    rating: 4.7,
    reviews: 88,
  },
  {
    name: "Elegance Spa Flingern",
    badge: "Premium Badge",
    location: "Flingern, Düsseldorf",
    services: "Haarschnitt, Wellness-Behandlungen",
    imgSrc: "https://picsum.photos/300/202",
    hint: "spa interior",
    rating: 4.8,
    reviews: 95,
  },
];

type BookingState = {
  salon: string;
  services: string[];
  step: number;
  selectedService: string | null;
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

function BookingFlow({ booking, setBooking }: { booking: BookingState; setBooking: (state: BookingState | null) => void; }) {
    const { t } = useLanguage();
    
    const handleServiceSelect = (service: string) => {
        setBooking({ ...booking, selectedService: service, step: 2 });
    };

    const handleDateSelect = (date: Date | undefined) => {
        if (!date) return;
        setBooking({ ...booking, selectedDate: date, step: 3 });
    };

    const handleTimeSelect = (time: string) => {
        setBooking({ ...booking, selectedTime: time, step: 4 });
    };
    
    const handleConfirmBooking = () => {
        setBooking({ ...booking, step: 5 });
    };

    const resetBooking = () => {
        setBooking(null);
    };

    const availableTimes = ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

    return (
        <div id="booking-container" className="mb-16 bg-card rounded-2xl p-4 md:p-8 shadow-lg transition-all duration-500">
            <h3 className="text-2xl font-bold mb-6 text-foreground">{t('bookAppointmentAt')} {booking.salon}</h3>
            
            <BookingProgressBar step={booking.step} />

            {booking.step === 1 && (
                <div>
                    <h4 className="font-bold text-lg mb-4">{t('chooseService')}</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {booking.services.map(service => (
                            <Button key={service} variant="outline" onClick={() => handleServiceSelect(service)}>{service}</Button>
                        ))}
                    </div>
                </div>
            )}
            
            {booking.step === 2 && (
                <div>
                    <h4 className="font-bold text-lg mb-4">{t('chooseDate', { service: booking.selectedService })}</h4>
                    <div className="flex justify-center">
                         <Calendar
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
                    <h4 className="font-bold text-lg mb-4">{t('chooseTime', { service: booking.selectedService, date: booking.selectedDate?.toLocaleDateString('de-DE') })}</h4>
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
                        <p><strong>{t('service')}:</strong> {booking.selectedService}</p>
                        <p><strong>{t('date')}:</strong> {booking.selectedDate?.toLocaleDateString('de-DE')}</p>
                        <p><strong>{t('time')}:</strong> {booking.selectedTime}</p>
                    </div>
                    <Button className="mt-6 w-full md:w-auto" size="lg" onClick={handleConfirmBooking}>{t('bookWithBinding')}</Button>
                </div>
            )}

            {booking.step === 5 && (
                <div className="text-center p-4">
                    <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                    <h4 className="font-bold text-2xl text-primary mb-4">{t('bookingSuccessful')}</h4>
                    <p className="text-muted-foreground mb-4">{t('bookingThanks')}</p>
                    <div className="space-y-1 text-muted-foreground bg-secondary/50 p-4 rounded-lg inline-block">
                        <p><strong>{t('salon')}:</strong> {booking.salon}</p>
                        <p><strong>{t('service')}:</strong> {booking.selectedService}</p>
                        <p><strong>{t('date')}:</strong> {booking.selectedDate?.toLocaleDateString('de-DE')}</p>
                        <p><strong>{t('time')}:</strong> {booking.selectedTime}</p>
                    </div>
                    <Button className="mt-6 w-full md:w-auto" onClick={resetBooking}>{t('newBooking')}</Button>
                </div>
            )}
            
            {booking.step < 5 && (
                 <div className="mt-6 text-center">
                    <Button variant="ghost" onClick={resetBooking}>{t('cancelBooking')}</Button>
                </div>
            )}
        </div>
    );
}


export function SalonsSection() {
    const { t } = useLanguage();
    const [searchTerm, setSearchTerm] = useState('');
    const [booking, setBooking] = useState<BookingState | null>(null);

    const filteredSalons = allSalons.filter(salon =>
        salon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        salon.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        salon.services.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const startBooking = (salonName: string, services: string[]) => {
        setBooking({
            salon: salonName,
            services: services,
            step: 1,
            selectedService: null,
            selectedDate: null,
            selectedTime: null,
        });
        setTimeout(() => {
            document.getElementById('booking-container')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };

    return (
        <section id="salons" className="py-16 bg-background">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
                    {t('salonsTitle')}
                </h2>
                <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
                    {t('salonsSubtitle')}
                </p>

                {booking ? (
                    <BookingFlow booking={booking} setBooking={setBooking} />
                ) : (
                    <>
                        <div className="mb-12">
                            <Input
                                type="text"
                                placeholder={t('searchSalonsPlaceholder')}
                                className="w-full max-w-lg mx-auto block p-3 rounded-full focus:ring-primary"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredSalons.map((salon) => (
                                <div key={salon.name} className="bg-card rounded-2xl shadow-md overflow-hidden flex flex-col">
                                    <Image src={salon.imgSrc} alt={salon.name} width={400} height={250} data-ai-hint={salon.hint} className="w-full h-56 object-cover" />
                                    <div className="p-6 flex flex-col flex-grow">
                                        {salon.badge === 'Premium Badge' ? (
                                             <Badge className="bg-yellow-400 text-yellow-900 hover:bg-yellow-400/90 w-fit mb-2">
                                                <Award className="w-4 h-4 mr-1"/>
                                                {t('premiumBadge')}
                                             </Badge>
                                        ) : (
                                            <div className="h-7 mb-2"></div>
                                        )}
                                        <h4 className="text-xl font-bold text-foreground mb-2">{salon.name}</h4>
                                        <div className="flex items-center text-sm text-muted-foreground mb-2">
                                            <Star className="w-4 h-4 mr-1 text-yellow-500 fill-yellow-500" />
                                            <span>{salon.rating} ({salon.reviews} {t('reviews')})</span>
                                        </div>
                                        <p className="text-muted-foreground mb-1">{salon.location}</p>
                                        <p className="text-muted-foreground text-sm mb-4 flex-grow">Services: {salon.services}</p>
                                        <Button className="w-full mt-auto" onClick={() => startBooking(salon.name, salon.services.split(', '))}>{t('bookNow')}</Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                <div className="mt-16 bg-secondary/50 rounded-2xl p-8 text-center">
                    <h3 className="text-2xl font-bold mb-4 text-foreground">{t('premiumBadgeProgram')}</h3>
                    <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                        {t('premiumBadgeSubtitle')}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-card rounded-xl p-6 shadow-md">
                            <h4 className="text-xl font-bold mb-3 text-foreground">{t('standardBadge')}</h4>
                            <p className="text-muted-foreground mb-4">{t('standardBadgeText')}</p>
                            <ul className="text-muted-foreground text-sm space-y-2 text-left list-disc list-inside">
                                {t('standardBadgeFeatures').map((feature: string) => <li key={feature}>{feature}</li>)}
                            </ul>
                        </div>
                        <div className="bg-card rounded-xl p-6 shadow-md border-2 border-primary">
                            <h4 className="text-xl font-bold mb-3 text-foreground">{t('premiumBadge')}</h4>
                            <p className="text-muted-foreground mb-4">{t('premiumBadgeText')}</p>
                            <ul className="text-muted-foreground text-sm space-y-2 text-left list-disc list-inside">
                                {t('premiumBadgeFeatures').map((feature: string) => <li key={feature}>{feature}</li>)}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

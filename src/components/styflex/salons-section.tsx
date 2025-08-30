
'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import React, { useState, useEffect } from 'react';
import { useLanguage } from "@/context/language-context";
import { Star, Award } from "lucide-react";
import { Badge } from "../ui/badge";
import { BookingFlow, BookingState } from "./booking-flow";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { getHomepageImages } from "@/lib/firebase/homepage-service";
import { Skeleton } from "../ui/skeleton";
import type { ImageType } from "@/app/admin/homepage-images/page";

interface Salon {
    id: string; // Using a unique ID, can be salon's user UID from Firebase
    name: string;
    badge: string;
    location: string;
    services: { name: string; type: 'base' | 'extra'; price: number; }[];
    imgSrc: string;
    hint: string;
    rating: number;
    reviews: number;
}

const defaultSalons: Salon[] = [
  {
    id: "salon-1",
    name: "Glam Studio Altstadt",
    badge: "Premium Badge",
    location: "Altstadt, Düsseldorf",
    services: [
        { name: "Haarschnitt", type: "base", price: 0 },
        { name: "Färben", type: "extra", price: 50 },
        { name: "Maniküre", type: "extra", price: 30 },
    ],
    imgSrc: "https://placehold.co/300x200",
    hint: "modern salon",
    rating: 4.9,
    reviews: 124,
  },
  {
    id: "salon-2",
    name: "Chic Salon Oberkassel",
    badge: "Standard Badge",
    location: "Oberkassel, Düsseldorf",
    services: [
        { name: "Haarschnitt", type: "base", price: 0 },
        { name: "Bartpflege", type: "base", price: 0 },
        { name: "Augenbrauenkorrektur", type: "extra", price: 15 },
    ],
    imgSrc: "https://placehold.co/300x201",
    hint: "classy salon",
    rating: 4.7,
    reviews: 88,
  },
  {
    id: "salon-3",
    name: "Elegance Spa Flingern",
    badge: "Premium Badge",
    location: "Flingern, Düsseldorf",
    services: [
        { name: "Haarschnitt", type: "base", price: 0 },
        { name: "Wellness-Behandlungen", type: "extra", price: 80 },
        { name: "Styling", type: "extra", price: 40 },
    ],
    imgSrc: "https://placehold.co/300x202",
    hint: "spa interior",
    rating: 4.8,
    reviews: 95,
  },
];

export function SalonsSection() {
    const { t } = useLanguage();
    const [searchTerm, setSearchTerm] = useState('');
    const [booking, setBooking] = useState<BookingState | null>(null);
    const [salons, setSalons] = useState<Salon[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchSalons() {
            const imagesData = await getHomepageImages();
            const dbSalons: ImageType[] = imagesData?.premierSalons?.images || [];
            
            const mergedSalons = defaultSalons.map((salon, index) => {
                const dbSalon = dbSalons[index];
                return dbSalon ? { ...salon, name: dbSalon.title, imgSrc: dbSalon.imgSrc, hint: dbSalon.hint } : salon;
            });
            setSalons(mergedSalons);
            setLoading(false);
        }
        fetchSalons();
    }, []);

    const filteredSalons = salons.filter(salon =>
        salon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        salon.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        salon.services.some(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const startBooking = (salon: Salon) => {
        setBooking({
            salon: salon.name,
            salonId: salon.id,
            services: salon.services,
            step: 1,
            selectedServices: [],
            selectedDate: null,
            selectedTime: null,
        });
        setTimeout(() => {
            document.getElementById('booking-container')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };

    const renderSalonCard = (salon: Salon) => (
        <div key={salon.name} className="bg-card rounded-2xl shadow-md overflow-hidden flex flex-col border-2 border-primary/20 h-full">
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
                <p className="text-muted-foreground text-sm mb-4 flex-grow">Services: {salon.services.map(s => s.name).join(', ')}</p>
                <Button className="w-full mt-auto" onClick={() => startBooking(salon)}>{t('bookNow')}</Button>
            </div>
        </div>
    );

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
                        {/* Desktop Grid */}
                        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {loading ? (
                                [...Array(3)].map((_, i) => <Skeleton key={i} className="h-[500px] w-full rounded-2xl" />)
                            ) : (
                                filteredSalons.map((salon) => renderSalonCard(salon))
                            )}
                        </div>
                        {/* Mobile Carousel */}
                        <div className="md:hidden">
                            <Carousel opts={{ loop: true }} className="w-full max-w-xs mx-auto">
                                <CarouselContent>
                                    {loading ? (
                                        <CarouselItem><Skeleton className="h-[500px] w-full rounded-2xl" /></CarouselItem>
                                    ) : (
                                        filteredSalons.map((salon) => (
                                            <CarouselItem key={salon.name} className="basis-full">
                                                <div className="p-1 h-full">
                                                    {renderSalonCard(salon)}
                                                </div>
                                            </CarouselItem>
                                        ))
                                    )}
                                </CarouselContent>
                                <div className="flex justify-center items-center gap-4 mt-4">
                                    <CarouselPrevious />
                                    <CarouselNext />
                                </div>
                            </Carousel>
                        </div>
                    </>
                )}

                <div className="mt-16 bg-secondary/50 rounded-2xl p-8 text-center border-2 border-primary/20">
                    <h3 className="text-2xl font-bold mb-4 text-foreground">{t('premiumBadgeProgram')}</h3>
                    <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                        {t('premiumBadgeSubtitle')}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-card rounded-xl p-6 shadow-md border-2 border-primary/20">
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

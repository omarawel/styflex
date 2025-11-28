'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import React, { useState, useEffect, Suspense } from 'react';
import { useLanguage } from "@/context/language-context";
import { Star, Award } from "lucide-react";
import { Badge } from "../ui/badge";
import { BookingFlow, BookingState } from "./booking-flow";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Skeleton } from "../ui/skeleton";
import type { Salon } from "@/lib/types/salon";
import { useSearchParams } from "next/navigation";
import { collection, onSnapshot, query, where, orderBy, limit } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { getSalonServices } from "@/lib/firebase/salon-service";

function SalonsContent() {
    const { t } = useLanguage();
    const searchParams = useSearchParams();
    const [searchTerm, setSearchTerm] = useState('');
    const [booking, setBooking] = useState<BookingState | null>(null);
    const [salons, setSalons] = useState<Salon[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const searchFromQuery = searchParams.get('search');
        if (searchFromQuery) {
            setSearchTerm(searchFromQuery);
        }
    }, [searchParams]);

    useEffect(() => {
        const salonsRef = collection(db, "users");
        const q = query(
            salonsRef,
            where("role", "==", "salon"),
            where("approved", "==", true),
            orderBy("createdAt", "desc"),
            limit(6)
        );

        const unsubscribe = onSnapshot(q, async (snapshot) => {
            const fetchedSalons = await Promise.all(snapshot.docs.map(async (doc) => {
                const salonData = { uid: doc.id, ...doc.data() } as Salon;
                salonData.services = await getSalonServices(salonData.uid);
                return salonData;
            }));
            setSalons(fetchedSalons);
            setLoading(false);
        }, (error) => {
            console.error("Failed to fetch approved salons:", error);
            setLoading(false);
        });
        
        return () => unsubscribe();
    }, []);

    const filteredSalons = salons.filter(salon =>
        salon.salonName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (salon.address && salon.address.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (salon.specialties && salon.specialties.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (Array.isArray(salon.services) && salon.services.some(s => s.name.toLowerCase().includes(searchTerm.toLowerCase())))
    );

    const startBooking = (salon: Salon) => {
        setBooking({
            salon: salon.salonName,
            salonId: salon.uid,
            services: salon.services || [],
            step: 1,
            selectedServices: [],
            selectedDate: null,
            selectedTime: null,
        });
        setTimeout(() => {
            document.getElementById('booking-container')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };

    const isPremium = (salon: Salon) => {
        return salon.featuredSections && salon.featuredSections.includes('premier_salons');
    }

    const renderSalonCard = (salon: Salon) => (
        <div key={salon.uid} className="bg-card rounded-2xl shadow-md overflow-hidden flex flex-col border-2 border-primary/20 h-full">
            <Image src={salon.profilePictureUrl || 'https://placehold.co/400x250'} alt={salon.salonName} width={400} height={250} data-ai-hint={salon.salonName.toLowerCase()} className="w-full h-56 object-cover" />
            <div className="p-6 flex flex-col flex-grow">
                {isPremium(salon) ? (
                     <Badge className="bg-yellow-400 text-yellow-900 hover:bg-yellow-400/90 w-fit mb-2">
                        <Award className="w-4 h-4 mr-1"/>
                        {t('premiumBadge')}
                     </Badge>
                ) : (
                    <div className="h-7 mb-2"></div>
                )}
                <h4 className="text-xl font-bold text-foreground mb-2">{salon.salonName}</h4>
                <div className="flex items-center text-sm text-muted-foreground mb-2">
                    <Star className="w-4 h-4 mr-1 text-yellow-500 fill-yellow-500" />
                    <span>{(salon.averageRating || 0).toFixed(1)} ({salon.reviewCount || 0} {t('reviews')})</span>
                </div>
                <p className="text-muted-foreground mb-1">{salon.address || 'Keine Adresse angegeben'}</p>
                <p className="text-muted-foreground text-sm mb-4 flex-grow">Services: {(Array.isArray(salon.services) ? salon.services : []).slice(0, 2).map(s => s.name).join(', ')}...</p>
                <Button className="w-full mt-auto" onClick={() => startBooking(salon)}>{t('bookNow')}</Button>
            </div>
        </div>
    );

    return (
        <>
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
                                        <CarouselItem key={salon.uid} className="basis-full">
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
        </>
    );
}

export function SalonsSection() {
    const { t } = useLanguage();
    return (
        <section id="salons" className="py-16 bg-background">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
                    {t('salonsTitle')}
                </h2>
                <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
                    {t('salonsSubtitle')}
                </p>
                <Suspense fallback={<Skeleton className="h-96 w-full" />}>
                    <SalonsContent />
                </Suspense>
            </div>
        </section>
    );
}


'use client';

import { useLanguage } from "@/context/language-context";
import Image from "next/image";
import { Award, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { BookingFlow, BookingState } from "./booking-flow";
import { getHomepageImages } from "@/lib/firebase/homepage-service";
import type { ImageType } from "@/app/admin/homepage-images/page";
import { Skeleton } from "../ui/skeleton";

interface Salon {
    id: string;
    name: string,
    location: string,
    imgSrc: string,
    hint: string,
    rating: number,
    reviews: number,
    services: string[]
}

export function FeaturedSalonsSection() {
  const { t } = useLanguage();
  const [booking, setBooking] = useState<BookingState | null>(null);
  const [salons, setSalons] = useState<Salon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSalons() {
        const imagesData = await getHomepageImages();
        const defaultSalons: Salon[] = t('featuredSalonsList').map((s: any, i: number) => ({...s, id: `featured-${i+1}`}));
        const fetchedSalons = imagesData?.featuredSalons?.images || [];

        const mergedSalons = defaultSalons.map((salon: Salon, index: number) => {
            const dbSalon: ImageType = fetchedSalons[index];
            return dbSalon ? { ...salon, name: dbSalon.title, imgSrc: dbSalon.imgSrc, hint: dbSalon.hint } : salon;
        });

        setSalons(mergedSalons);
        setLoading(false);
    }
    fetchSalons();
  }, [t]);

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
        document.getElementById('booking-container-featured')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const renderSalonCard = (salon: Salon) => (
    <div key={salon.name} className="bg-card rounded-2xl shadow-lg overflow-hidden flex flex-col border-2 border-primary/20 h-full">
        <div className="relative">
            <Image 
                src={salon.imgSrc} 
                alt={salon.name} 
                width={400} 
                height={250} 
                data-ai-hint={salon.hint} 
                className="w-full h-56 object-cover" 
            />
            <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                <Award className="w-4 h-4 mr-1"/>
                {t('topSalon')}
            </Badge>
        </div>
        <div className="p-6 flex flex-col flex-grow">
            <h4 className="text-xl font-bold text-foreground mb-2">{salon.name}</h4>
            <p className="text-muted-foreground text-sm mb-2">{salon.location}</p>
            <div className="flex items-center text-sm text-muted-foreground mb-4">
                <Star className="w-4 h-4 mr-1 text-yellow-500 fill-yellow-500" />
                <span>{salon.rating} ({salon.reviews} {t('reviews')})</span>
            </div>
            <Button className="w-full mt-auto" onClick={() => startBooking(salon)}>{t('bookNow')}</Button>
        </div>
    </div>
  );

  return (
    <section className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          {t('featuredSalonsTitle')}
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          {t('featuredSalonsSubtitle')}
        </p>
        
        {booking ? (
          <div id="booking-container-featured">
            <BookingFlow booking={booking} setBooking={setBooking} />
          </div>
        ) : (
          <>
            {/* Desktop Grid */}
            <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {loading ? (
                [...Array(3)].map((_, i) => <Skeleton key={i} className="w-full h-[450px] rounded-2xl" />)
              ) : (
                salons.map((salon) => renderSalonCard(salon))
              )}
            </div>

            {/* Mobile Carousel */}
            <div className="md:hidden">
                <Carousel opts={{ loop: true }} className="w-full max-w-xs mx-auto">
                    <CarouselContent>
                        {loading ? (
                             <CarouselItem className="basis-full">
                                <Skeleton className="w-full h-[450px] rounded-2xl" />
                             </CarouselItem>
                        ) : (
                           salons.map((salon) => (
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

            <div className="text-center mt-12">
                <Button asChild variant="outline" size="lg">
                    <Link href="/featured-salons">{t('seeMore')}</Link>
                </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

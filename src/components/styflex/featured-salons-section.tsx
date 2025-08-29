
'use client';

import { useLanguage } from "@/context/language-context";
import Image from "next/image";
import { Award, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Link from "next/link";
import React, { useState } from "react";
import { BookingFlow, BookingState } from "./booking-flow";

export function FeaturedSalonsSection() {
  const { t } = useLanguage();
  const featuredSalons = t('featuredSalonsList');
  const [booking, setBooking] = useState<BookingState | null>(null);

  const startBooking = (salon: { name: string }) => {
    // Mock services for featured salons, as they are not in the main list
    const mockServices = ['Haarschnitt', 'Färben', 'Styling'];
    setBooking({
        salon: salon.name,
        services: mockServices,
        step: 1,
        selectedService: null,
        selectedDate: null,
        selectedTime: null,
    });
    setTimeout(() => {
        document.getElementById('booking-container-featured')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };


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
              {featuredSalons.map((salon: {name: string, location: string, imgSrc: string, hint: string, rating: number, reviews: number}) => (
                <div key={salon.name} className="bg-card rounded-2xl shadow-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300 border-2 border-primary/20">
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
              ))}
            </div>

            {/* Mobile Carousel */}
            <div className="md:hidden">
                <Carousel opts={{ loop: true }} className="w-full max-w-sm mx-auto">
                    <CarouselContent>
                        {featuredSalons.map((salon: {name: string, location: string, imgSrc: string, hint: string, rating: number, reviews: number}) => (
                            <CarouselItem key={salon.name} className="basis-full">
                                <div className="p-1">
                                    <div className="bg-card rounded-2xl shadow-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300 h-full border-2 border-primary/20">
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
                                </div>
                            </CarouselItem>
                        ))}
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

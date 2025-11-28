
'use client';

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { CheckIcon } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import React, { useState, useEffect } from "react";
import { BookingFlow, BookingState } from "./booking-flow";
import { getHomepageImages } from "@/lib/firebase/homepage-service";
import { Skeleton } from "../ui/skeleton";

export function VipServiceSection() {
  const { t } = useLanguage();
  const vipFeatures = t('vipFeaturesList');
  const [booking, setBooking] = useState<BookingState | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchImage() {
        const imagesData = await getHomepageImages();
        if (imagesData?.vip?.images?.[0]?.imgSrc) {
            setImageUrl(imagesData.vip.images[0].imgSrc);
        } else {
            setImageUrl("https://images.unsplash.com/photo-1633681138600-295fcd688876?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxWaXAlMjBCZWF1dHklMjBzZXJ2aWNlJTIwfGVufDB8fHx8MTc2NDMzMzUxMHww&ixlib=rb-4.1.0&q=80&w=1080");
        }
        setLoading(false);
    }
    fetchImage();
  }, []);

  const startBooking = () => {
    const vipServices = [
      { name: 'On-Demand Styling', type: 'extra', price: 300 },
      { name: 'Express-Styling Event', type: 'extra', price: 500 },
      { name: 'Private Wellness', type: 'extra', price: 1000 },
    ] as { name: string, type: 'base' | 'extra', price: number }[];
    
    setBooking({
        salon: "VIP Service",
        salonId: "vip-service", // A special ID for VIP services
        services: vipServices,
        step: 1,
        selectedServices: [],
        selectedDate: null,
        selectedTime: null,
    });
     setTimeout(() => {
        document.getElementById('vip-booking-container')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };


  return (
    <section id="vip" className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4">
        {booking ? (
            <div id="vip-booking-container">
                <BookingFlow booking={booking} setBooking={setBooking} />
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
                <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
                {t('vipTitle')}
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                {t('vipSubtitle')}
                </p>
                <ul className="mb-8 space-y-4">
                {vipFeatures.map((feature: string) => (
                    <li key={feature} className="flex items-start text-lg">
                        <CheckIcon className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                    </li>
                ))}
                </ul>
                <Button size="lg" className="text-lg" onClick={startBooking}>{t('bookVipService')}</Button>
            </div>
            <div className="order-1 md:order-2">
                 {loading ? <Skeleton className="rounded-2xl w-full aspect-[4/3]" /> : (
                    <Image 
                        src={imageUrl || "https://images.unsplash.com/photo-1633681138600-295fcd688876?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxWaXAlMjBCZWF1dHklMjBzZXJ2aWNlJTIwfGVufDB8fHx8MTc2NDMzMzUxMHww&ixlib=rb-4.1.0&q=80&w=1080"}
                        alt={t('vipAlt')}
                        width={800}
                        height={600}
                        data-ai-hint="luxury beauty"
                        className="rounded-2xl shadow-md w-full" 
                    />
                 )}
            </div>
            </div>
        )}
      </div>
    </section>
  );
}

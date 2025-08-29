
'use client';

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { CheckIcon } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import React, { useState } from "react";
import { BookingFlow, BookingState } from "./booking-flow";

export function VipServiceSection() {
  const { t } = useLanguage();
  const vipFeatures = t('vipFeaturesList');
  const [booking, setBooking] = useState<BookingState | null>(null);

  const startBooking = () => {
    // Mock services for VIP booking
    const vipServices = ['On-Demand Styling', 'Express-Styling Event', 'Private Wellness'];
    setBooking({
        salon: "VIP Service",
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
                <Image 
                    src="https://picsum.photos/800/601"
                    alt={t('vipAlt')}
                    width={800}
                    height={600}
                    data-ai-hint="luxury beauty"
                    className="rounded-2xl shadow-md w-full" 
                />
            </div>
            </div>
        )}
      </div>
    </section>
  );
}

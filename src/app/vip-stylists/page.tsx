
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState } from "react";
import { BookingFlow, type BookingState } from "@/components/styflex/booking-flow";

const vipStylists = [
  {
    name: "Elena Vogue",
    specialty: "Avant-Garde & Editorial",
    description: "Elena ist bekannt für ihre kreativen und mutigen Styles, die die Grenzen der Haarkunst neu definieren. Perfekt für Fashion-Events und Fotoshootings.",
    imgSrc: "https://picsum.photos/400/400?random=1",
    hint: "fashion model portrait"
  },
  {
    name: "Marco Cavalli",
    specialty: "Classic Cuts & Luxury Color",
    description: "Marco meistert die Kunst der klassischen Eleganz. Seine Farbtechniken sind unübertroffen und verleihen jedem Look eine luxuriöse Tiefe.",
    imgSrc: "https://picsum.photos/400/400?random=2",
    hint: "male model classic"
  },
  {
    name: "Sophia Lorenza",
    specialty: "Bridal & Red Carpet",
    description: "Sophia kreiert atemberaubende Looks für die wichtigsten Momente im Leben. Ihre Hochsteckfrisuren und glamourösen Wellen sind legendär.",
    imgSrc: "https://picsum.photos/400/400?random=3",
    hint: "elegant woman hair"
  },
    {
    name: "Leonardo Ricci",
    specialty: "Men's Grooming & Modern Styles",
    description: "Leonardo ist der Experte für den modernen Gentleman. Von präzisen Fades bis hin zu perfektionierten Bärten – er liefert erstklassige Ergebnisse.",
    imgSrc: "https://picsum.photos/400/400?random=4",
    hint: "man grooming beard"
  },
];

export default function VipStylistsPage() {
  const [booking, setBooking] = useState<BookingState | null>(null);

  const startBooking = (stylistName: string) => {
    // Mock services for VIP stylists
    const vipServices = ['Exklusivberatung', 'Red Carpet Styling', 'Editorial Look'];
    setBooking({
        salon: stylistName, // Using stylist name as the "salon" for booking context
        services: vipServices,
        step: 1,
        selectedServices: [],
        selectedDate: null,
        selectedTime: null,
    });
     setTimeout(() => {
        document.getElementById('vip-stylist-booking-container')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };


  return (
    <div className="p-4 md:p-8">
      <Card className="overflow-hidden">
        <CardHeader className="p-0">
            <div className="relative w-full h-64">
                <Image
                    src="https://picsum.photos/1200/400"
                    alt="VIP Stylists Banner"
                    layout="fill"
                    objectFit="cover"
                    className="brightness-50"
                    data-ai-hint="luxury salon interior"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
                     <h1 className="text-4xl md:text-5xl font-bold font-headline">Unsere VIP Stylisten</h1>
                     <p className="mt-2 text-lg max-w-2xl">Buchen Sie einen exklusiven Termin mit den besten Stylisten der Stadt für ein unvergleichliches Erlebnis.</p>
                </div>
            </div>
        </CardHeader>
        <CardContent className="p-4 md:p-8">
            {booking ? (
              <div id="vip-stylist-booking-container">
                  <BookingFlow booking={booking} setBooking={setBooking} />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                {vipStylists.map((stylist) => (
                  <Card key={stylist.name} className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-secondary/50">
                    <Avatar className="w-24 h-24 sm:w-32 sm:h-32 border-4 border-primary/50">
                      <AvatarImage src={stylist.imgSrc} alt={stylist.name} data-ai-hint={stylist.hint} />
                      <AvatarFallback>{stylist.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="text-center sm:text-left">
                      <CardTitle className="text-2xl font-bold">{stylist.name}</CardTitle>
                      <CardDescription className="text-primary font-medium mt-1">{stylist.specialty}</CardDescription>
                      <p className="text-muted-foreground mt-3 text-sm">{stylist.description}</p>
                      <Button className="mt-4" onClick={() => startBooking(stylist.name)}>Termin anfragen</Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}

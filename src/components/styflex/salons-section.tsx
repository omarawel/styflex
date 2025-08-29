'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import React, { useState } from 'react';

const allSalons = [
  {
    name: "Glam Studio Altstadt",
    badge: "Premium Badge",
    location: "Altstadt, Düsseldorf",
    services: "Haarschnitt, Färben, Maniküre",
    imgSrc: "https://picsum.photos/300/200",
    hint: "modern salon"
  },
  {
    name: "Chic Salon Oberkassel",
    badge: "Standard Badge",
    location: "Oberkassel, Düsseldorf",
    services: "Bartpflege, Augenbrauenkorrektur",
    imgSrc: "https://picsum.photos/300/201",
    hint: "classy salon"
  },
  {
    name: "Elegance Spa Flingern",
    badge: "Premium Badge",
    location: "Flingern, Düsseldorf",
    services: "Haarschnitt, Wellness-Behandlungen",
    imgSrc: "https://picsum.photos/300/202",
    hint: "spa interior"
  },
];

type BookingState = {
  salon: string;
  services: string[];
  step: number;
  selectedService: string | null;
  selectedDate: string | null;
  selectedTime: string | null;
};

export function SalonsSection() {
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

  const resetBooking = () => {
    setBooking(null);
  };

  const handleServiceSelect = (service: string) => {
    if (!booking) return;
    setBooking({ ...booking, selectedService: service, step: 2 });
  };

  const handleDateSelect = (date: string) => {
    if (!booking) return;
    setBooking({ ...booking, selectedDate: date, step: 3 });
  };
  
  const handleTimeSelect = (time: string) => {
    if (!booking) return;
    setBooking({ ...booking, selectedTime: time, step: 4 });
  };

  const handleConfirmBooking = () => {
    if (!booking) return;
    setBooking({ ...booking, step: 5 });
  };

  const renderBookingStep = () => {
    if (!booking) return null;

    const steps = ['Service', 'Datum', 'Zeit', 'Bestätigen'];
    const availableDates = ["Heute", "Morgen", "Übermorgen", "Nächste Woche"];
    const availableTimes = ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

    return (
      <div id="booking-container" className="mb-16 bg-card rounded-2xl p-8 shadow-lg transition-all duration-500">
        <h3 className="text-2xl font-bold mb-6 text-foreground">Termin buchen bei {booking.salon}</h3>
        <div className="flex items-center justify-between mb-8 text-xs md:text-sm">
          {steps.map((step, index) => (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center text-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${booking.step > index ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                  {booking.step > index + 1 ? '✓' : index + 1}
                </div>
                <p className={`mt-2 font-medium ${booking.step >= index + 1 ? 'text-foreground' : 'text-muted-foreground'}`}>{step}</p>
              </div>
              {index < steps.length - 1 && <div className={`flex-1 h-1 mx-2 transition-colors ${booking.step > index + 1 ? 'bg-primary' : 'bg-muted'}`}></div>}
            </React.Fragment>
          ))}
        </div>

        {booking.step === 1 && (
          <div>
            <h4 className="font-bold text-lg mb-4">1. Dienstleistung wählen</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {booking.services.map(service => (
                <Button key={service} variant="outline" onClick={() => handleServiceSelect(service)}>{service}</Button>
              ))}
            </div>
          </div>
        )}

        {booking.step === 2 && (
           <div>
            <h4 className="font-bold text-lg mb-4">2. Datum für {booking.selectedService} wählen</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {availableDates.map(date => (
                <Button key={date} variant="outline" onClick={() => handleDateSelect(date)}>{date}</Button>
              ))}
            </div>
          </div>
        )}

        {booking.step === 3 && (
           <div>
            <h4 className="font-bold text-lg mb-4">3. Uhrzeit für {booking.selectedService} am {booking.selectedDate} wählen</h4>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
              {availableTimes.map(time => (
                <Button key={time} variant="outline" onClick={() => handleTimeSelect(time)}>{time}</Button>
              ))}
            </div>
          </div>
        )}

        {booking.step === 4 && (
          <div>
            <h4 className="font-bold text-lg mb-4">4. Buchung bestätigen</h4>
            <div className="space-y-2 text-muted-foreground">
              <p><strong>Salon:</strong> {booking.salon}</p>
              <p><strong>Dienstleistung:</strong> {booking.selectedService}</p>
              <p><strong>Datum:</strong> {booking.selectedDate}</p>
              <p><strong>Uhrzeit:</strong> {booking.selectedTime}</p>
            </div>
            <Button className="mt-6" onClick={handleConfirmBooking}>Jetzt verbindlich buchen</Button>
          </div>
        )}

         {booking.step === 5 && (
          <div className="text-center">
            <h4 className="font-bold text-2xl text-primary mb-4">Buchung erfolgreich!</h4>
            <p className="text-muted-foreground mb-4">Vielen Dank! Dein Termin ist bestätigt. Du erhältst in Kürze eine Bestätigungs-E-Mail.</p>
            <div className="space-y-1 text-muted-foreground">
              <p><strong>Salon:</strong> {booking.salon}</p>
              <p><strong>Dienstleistung:</strong> {booking.selectedService}</p>
              <p><strong>Datum:</strong> {booking.selectedDate}</p>
              <p><strong>Uhrzeit:</strong> {booking.selectedTime}</p>
            </div>
            <Button className="mt-6" onClick={resetBooking}>Neue Buchung</Button>
          </div>
        )}

        <div className="mt-6 text-center">
            <Button variant="ghost" onClick={resetBooking}>Buchung abbrechen</Button>
        </div>
      </div>
    );
  }

  return (
    <section id="salons" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          Düsseldorfs Premier Salons
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          Buchen Sie bei erstklassigen Salons in Düsseldorf.
        </p>

        {booking ? renderBookingStep() : (
          <>
            <div className="mb-12">
              <Input
                type="text"
                placeholder="Suche nach Name, Ort oder Service..."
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
                    <h4 className="text-xl font-bold text-foreground mb-2">{salon.name}</h4>
                    <p className="text-sm text-primary font-semibold mb-2">{salon.badge}</p>
                    <p className="text-muted-foreground mb-1">{salon.location}</p>
                    <p className="text-muted-foreground text-sm mb-4 flex-grow">Services: {salon.services}</p>
                    <Button className="w-full mt-auto" onClick={() => startBooking(salon.name, salon.services.split(', '))}>Jetzt buchen</Button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
        
        <div className="mt-16 bg-secondary/50 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4 text-foreground">Premium Badge Programm</h3>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            Hebe deinen Salon in Düsseldorf mit unserem Badge-System hervor.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card rounded-xl p-6 shadow-md">
              <h4 className="text-xl font-bold mb-3 text-foreground">Standard Badge</h4>
              <p className="text-muted-foreground mb-4">Verliehen bei Anmeldung.</p>
              <ul className="text-muted-foreground text-sm space-y-2 text-left list-disc list-inside">
                <li>Sichtbar in der App</li>
                <li>60% Provision auf Zusatzleistungen</li>
              </ul>
            </div>
            <div className="bg-card rounded-xl p-6 shadow-md border-2 border-primary">
              <h4 className="text-xl font-bold mb-3 text-foreground">Premium Badge</h4>
              <p className="text-muted-foreground mb-4">Erhalte nach 3 Monaten (€49.99 Gebühr).</p>
              <ul className="text-muted-foreground text-sm space-y-2 text-left list-disc list-inside">
                <li>„Empfohlen von StyFlex“</li>
                <li>70% Provision auf Zusatzleistungen</li>
                <li>Zugang zu exklusiven Events</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

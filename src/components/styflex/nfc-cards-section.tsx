
'use client';

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { createNfcOrder } from "@/lib/firebase/nfc-order-service";
import React, { useState } from "react";

export function NfcCardsSection() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handleOrder = async (cardType: string) => {
    if (!user) {
        toast({
            title: "Anmeldung erforderlich",
            description: "Bitte melden Sie sich an, um eine Karte zu bestellen.",
            variant: "destructive"
        });
        router.push('/auth');
        return;
    }

    setIsLoading(cardType);
    try {
        await createNfcOrder({ 
            cardType, 
            userId: user.uid, 
            userEmail: user.email || '',
            userName: user.name || user.email?.split('@')[0] || ''
        });
        toast({
            title: "Bestellung erfolgreich!",
            description: `Ihre ${cardType}-Karte wurde bestellt und wird bald bearbeitet.`,
        });
    } catch (error) {
        toast({
            title: "Fehler bei der Bestellung",
            description: "Ihre Bestellung konnte nicht aufgegeben werden. Bitte versuchen Sie es später erneut.",
            variant: "destructive"
        });
    } finally {
        setIsLoading(null);
    }
  };


  const cards = [
    {
      title: 'Standard (PVC)',
      text: t('standardCardText'),
      price: "€14.99",
      cta: t('orderStandard'),
      borderClass: "border-2 border-primary/20",
    },
    {
      title: 'Premium (Bambus)',
      text: t('premiumCardText'),
      price: "€29.99",
      cta: t('orderPremium'),
      borderClass: "border-2 border-primary",
    },
    {
      title: 'Pro (Metal)',
      text: t('proCardText'),
      price: "€39.99",
      cta: t('orderPro'),
      borderClass: "border-2 border-primary/20",
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          {t('nfcTitle')}
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          {t('nfcSubtitle')}
        </p>
        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card) => (
             <div key={card.title} className={`bg-card rounded-2xl shadow-md p-8 text-center ${card.borderClass}`}>
              <h3 className="text-2xl font-bold text-foreground mb-4">{card.title}</h3>
              <p className="text-lg text-muted-foreground mb-4">{card.text}</p>
              <p className="text-3xl font-bold text-primary mb-6">{card.price}</p>
              <Button 
                className="w-full text-lg" 
                onClick={() => handleOrder(card.title)} 
                disabled={isLoading === card.title}
              >
                {isLoading === card.title ? 'Wird bestellt...' : card.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
            <Carousel opts={{ loop: true }} className="w-full max-w-xs mx-auto">
                <CarouselContent>
                    {cards.map((card) => (
                        <CarouselItem key={card.title} className="basis-full">
                           <div className="p-1">
                             <div className={`bg-card rounded-2xl shadow-md p-8 text-center h-full ${card.borderClass}`}>
                                <h3 className="text-2xl font-bold text-foreground mb-4">{card.title}</h3>
                                <p className="text-lg text-muted-foreground mb-4">{card.text}</p>
                                <p className="text-3xl font-bold text-primary mb-6">{card.price}</p>
                                <Button 
                                  className="w-full text-lg"
                                  onClick={() => handleOrder(card.title)}
                                  disabled={isLoading === card.title}
                                >
                                   {isLoading === card.title ? 'Wird bestellt...' : card.cta}
                                </Button>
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
      </div>
    </section>
  );
}

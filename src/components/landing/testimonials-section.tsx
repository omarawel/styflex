'use client';

import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Star } from 'lucide-react';
import Autoplay from "embla-carousel-autoplay"

const testimonials = [
  {
    quote: "Styflex hat die Art und Weise, wie ich meine Schönheitstermine verwalte, komplett verändert. Das Abonnement ist ein Lebensretter!",
    name: "Jessica M.",
    title: "Zufriedene Kundin",
  },
  {
    quote: "Der VIP-Heimservice ist purer Luxus. Mein Stylist war unglaublich professionell, und ich habe mich so verwöhnt gefühlt.",
    name: "Sarah L.",
    title: "VIP-Kundin",
  },
  {
    quote: "Ich liebe den Marktplatz! Dank der Empfehlungen von Styflex habe ich mein neues Lieblings-Haarserum entdeckt.",
    name: "Emily R.",
    title: "Beauty-Enthusiastin",
  },
    {
    quote: "Endlich eine Plattform, die meinen vollen Terminkalender versteht. Die Buchung ist ein Kinderspiel und die Servicequalität ist erstklassig.",
    name: "Michael B.",
    title: "Stamm-Abonnent",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">Was unsere Kunden sagen</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Hören Sie von echten Nutzern, die ihre Schönheitsroutinen mit Styflex verändert haben.
          </p>
        </div>
        <div className="relative mt-16 w-full max-w-4xl mx-auto">
          <Carousel
            className="w-full"
            plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
            opts={{ align: "start", loop: true }}
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card>
                      <CardContent className="flex flex-col items-center justify-center p-6 text-center h-64">
                         <div className="flex text-yellow-400 mb-4">
                          {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" className="h-5 w-5" />)}
                        </div>
                        <p className="italic text-muted-foreground">"{testimonial.quote}"</p>
                        <div className="mt-4">
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-8 flex justify-center gap-2">
              <CarouselPrevious className="static -translate-y-0" />
              <CarouselNext className="static -translate-y-0" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}

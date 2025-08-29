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
    quote: "Styflex has completely changed how I manage my beauty appointments. The subscription is a lifesaver!",
    name: "Jessica M.",
    title: "Happy Customer",
  },
  {
    quote: "The VIP home service is pure luxury. My stylist was incredibly professional, and I felt so pampered.",
    name: "Sarah L.",
    title: "VIP Client",
  },
  {
    quote: "I love the marketplace! I discovered my new favorite hair serum thanks to Styflex's recommendations.",
    name: "Emily R.",
    title: "Beauty Enthusiast",
  },
    {
    quote: "Finally, a platform that understands my busy schedule. Booking is a breeze and the quality of service is top-notch.",
    name: "Michael B.",
    title: "Regular Subscriber",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">What Our Clients Say</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Hear from real users who have transformed their beauty routines with Styflex.
          </p>
        </div>
        <Carousel
          className="mt-16 w-full max-w-4xl mx-auto"
          plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
          opts={{ align: "start", loop: true }}
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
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
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}

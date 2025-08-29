'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import Link from 'next/link';

const carouselImages = [
  { src: 'https://picsum.photos/1920/1080', alt: 'Modernes Salon-Interieur', hint: 'salon interior' },
  { src: 'https://picsum.photos/1920/1081', alt: 'VIP-Beauty-Service zu Hause', hint: 'beauty treatment' },
  { src: 'https://picsum.photos/1920/1082', alt: 'Premium-Schönheitsprodukte', hint: 'beauty products' },
];

export function HeroSection() {
  return (
    <section className="relative h-screen w-full">
      <Carousel
        className="absolute inset-0 h-full w-full"
        plugins={[Autoplay({ delay: 5000, stopOnInteraction: false })]}
        opts={{ loop: true }}
      >
        <CarouselContent>
          {carouselImages.map((image, index) => (
            <CarouselItem key={index}>
              <Card className="h-screen w-full border-none rounded-none">
                <CardContent className="relative h-full w-full p-0">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    data-ai-hint={image.hint}
                    priority={index === 0}
                  />
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent" />
      <div className="absolute inset-0 bg-primary/20 dark:bg-primary/10" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <div className="container">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-8xl">
            Revolutionieren Sie Ihre Schönheitsroutine
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg sm:text-xl lg:text-2xl">
            Buchen Sie Haarschnitte, Pflege und mehr im Abonnement – oder genießen Sie den VIP-Service zu Hause.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 transition-transform hover:scale-105 animate-pulse"
            >
              <Link href="#">Jetzt abonnieren</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-black transition-colors">
              <Link href="#features">Mehr erfahren</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

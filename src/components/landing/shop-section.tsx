'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { useIsMobile } from '@/hooks/use-mobile';
import { useEffect, useState } from 'react';

const products = [
  {
    name: 'Bio-Arganöl',
    price: '29,99 €',
    imageSrc: 'https://picsum.photos/400/400?random=1',
    hint: 'beauty product',
  },
  {
    name: 'Pro-Vitamin Shampoo',
    price: '19,99 €',
    imageSrc: 'https://picsum.photos/400/400?random=2',
    hint: 'haircare product',
  },
  {
    name: 'Seiden-Haarserum',
    price: '24,99 €',
    imageSrc: 'https://picsum.photos/400/400?random=3',
    hint: 'serum bottle',
  },
  {
    name: 'Tonerde-Gesichtsmaske',
    price: '34,99 €',
    imageSrc: 'https://picsum.photos/400/400?random=4',
    hint: 'skincare product',
  },
];

export function ShopSection() {
  const isMobile = useIsMobile();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const renderContent = () => {
    if (!isClient) {
      // Render grid on server to avoid layout shift
      return (
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Card key={product.name} className="overflow-hidden transition-shadow duration-300 hover:shadow-xl">
              <CardHeader className="p-0">
                <Image
                  src={product.imageSrc}
                  alt={product.name}
                  width={400}
                  height={400}
                  className="w-full h-auto object-cover"
                  data-ai-hint={product.hint}
                />
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-lg">{product.name}</CardTitle>
                <p className="mt-2 text-lg font-semibold text-primary">{product.price}</p>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button className="w-full">
                  <ShoppingCart className="mr-2 h-4 w-4" /> In den Warenkorb
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      );
    }
    
    if (isMobile) {
      return (
        <Carousel className="w-full max-w-xs mx-auto mt-12" opts={{ align: 'start', loop: true }}>
          <CarouselContent>
            {products.map((product) => (
              <CarouselItem key={product.name}>
                <div className="p-1">
                  <Card className="overflow-hidden transition-shadow duration-300 hover:shadow-xl">
                    <CardHeader className="p-0">
                      <Image
                        src={product.imageSrc}
                        alt={product.name}
                        width={400}
                        height={400}
                        className="w-full h-auto object-cover"
                        data-ai-hint={product.hint}
                      />
                    </CardHeader>
                    <CardContent className="p-4">
                      <CardTitle className="text-lg">{product.name}</CardTitle>
                      <p className="mt-2 text-lg font-semibold text-primary">{product.price}</p>
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <Button className="w-full">
                        <ShoppingCart className="mr-2 h-4 w-4" /> In den Warenkorb
                      </Button>
                    </CardFooter>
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
      );
    }

    return (
      <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <Card key={product.name} className="overflow-hidden transition-shadow duration-300 hover:shadow-xl">
            <CardHeader className="p-0">
              <Image
                src={product.imageSrc}
                alt={product.name}
                width={400}
                height={400}
                className="w-full h-auto object-cover"
                data-ai-hint={product.hint}
              />
            </CardHeader>
            <CardContent className="p-4">
              <CardTitle className="text-lg">{product.name}</CardTitle>
              <p className="mt-2 text-lg font-semibold text-primary">{product.price}</p>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <Button className="w-full">
                <ShoppingCart className="mr-2 h-4 w-4" /> In den Warenkorb
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <section id="shop" className="py-20 sm:py-28 bg-secondary/50 dark:bg-secondary/20">
      <div className="wavy-divider">
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="shape-fill"
          ></path>
        </svg>
      </div>
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">Unser Marktplatz</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Sorgfältig ausgewählte Produkte, die Ihre Schönheitsroutine ergänzen, direkt an Ihre Tür geliefert.
          </p>
        </div>
        {renderContent()}
      </div>
    </section>
  );
}

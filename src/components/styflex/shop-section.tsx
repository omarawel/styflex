
'use client';

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import { useCart } from "@/context/cart-context";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

export function ShopSection() {
  const { t } = useLanguage();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const products = t('products');

  const handleAddToCart = (product: any) => {
    addToCart(product);
    toast({
      title: "Produkt hinzugefügt",
      description: `${product.name} wurde zum Warenkorb hinzugefügt.`,
    });
  };

  return (
    <section id="shop" className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          {t('shopTitle')}
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          {t('shopSubtitle')}
        </p>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product: {name: string, brand: string, price: string, description: string, imgSrc: string, hint: string}) => (
            <div key={product.name} className="bg-card rounded-2xl shadow-md overflow-hidden flex flex-col border-2 border-primary/20">
              <Image 
                src={product.imgSrc}
                alt={product.name}
                width={400}
                height={300}
                data-ai-hint={product.hint}
                className="w-full h-56 object-cover" 
              />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-foreground mb-2">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{product.brand}</p>
                <p className="text-2xl font-bold text-primary mb-4">{product.price}</p>
                <p className="text-muted-foreground mb-6 flex-grow">{product.description}</p>
                <Button className="w-full text-lg mt-auto" onClick={() => handleAddToCart(product)}>{t('addToCart')}</Button>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
            <Carousel opts={{ loop: true }} className="w-full max-w-xs mx-auto">
                <CarouselContent>
                    {products.map((product: {name: string, brand: string, price: string, description: string, imgSrc: string, hint: string}) => (
                        <CarouselItem key={product.name} className="basis-full">
                            <div className="p-1">
                                <div className="bg-card rounded-2xl shadow-md overflow-hidden flex flex-col h-full border-2 border-primary/20">
                                    <Image 
                                        src={product.imgSrc}
                                        alt={product.name}
                                        width={400}
                                        height={300}
                                        data-ai-hint={product.hint}
                                        className="w-full h-56 object-cover" 
                                    />
                                    <div className="p-6 flex flex-col flex-grow">
                                        <h3 className="text-xl font-bold text-foreground mb-2">{product.name}</h3>
                                        <p className="text-sm text-muted-foreground mb-2">{product.brand}</p>
                                        <p className="text-2xl font-bold text-primary mb-4">{product.price}</p>
                                        <p className="text-muted-foreground mb-6 flex-grow">{product.description}</p>
                                        <Button className="w-full text-lg mt-auto" onClick={() => handleAddToCart(product)}>{t('addToCart')}</Button>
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
            <Button variant="outline" size="lg">{t('seeMore')}</Button>
        </div>

      </div>
    </section>
  );
}

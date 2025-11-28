'use client';

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import { type Product } from "@/lib/firebase/product-service";
import { Skeleton } from "../ui/skeleton";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase/config";

export function ShopSection() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const productsRef = collection(db, "products");
    const q = query(productsRef, orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
        const fetchedProducts = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate().toISOString()
        } as Product));
        setProducts(fetchedProducts);
        setLoading(false);
    }, (error) => {
        console.error("Failed to fetch products:", error);
        toast({
            title: "Fehler",
            description: "Produkte konnten nicht geladen werden.",
            variant: "destructive"
        });
        setLoading(false);
    });

    return () => unsubscribe();
  }, [toast]);


  const handleOrderProduct = (product: Product) => {
    const priceToUse = product.salePrice ? product.salePrice : product.price;
    router.push(`/checkout?itemType=${encodeURIComponent("Shop-Produkt")}&itemName=${encodeURIComponent(product.name)}&price=${encodeURIComponent(priceToUse.toFixed(2))}`);
  };

  const renderProductCard = (product: Product) => (
    <div key={product.id} className="bg-card rounded-2xl shadow-md overflow-hidden flex flex-col border-2 border-primary/20 h-full">
        <Image 
            src={product.imgSrc || "https://placehold.co/400x500"}
            alt={product.name}
            width={400}
            height={500}
            data-ai-hint={product.name.toLowerCase()}
            className="w-full h-80 object-cover" 
        />
        <div className="p-6 flex flex-col flex-grow">
            <h3 className="text-xl font-bold text-foreground mb-2">{product.name}</h3>
            <p className="text-sm text-muted-foreground mb-2">{product.brand}</p>
            <div className="mb-4">
              {product.salePrice ? (
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-bold text-destructive">€{product.salePrice.toFixed(2)}</p>
                  <p className="text-lg font-medium text-muted-foreground line-through">€{product.price.toFixed(2)}</p>
                </div>
              ) : (
                <p className="text-2xl font-bold text-primary">€{product.price.toFixed(2)}</p>
              )}
            </div>
            <p className="text-muted-foreground mb-6 flex-grow">{product.description}</p>
            <Button className="w-full text-lg mt-auto" onClick={() => handleOrderProduct(product)}>Jetzt bestellen</Button>
        </div>
    </div>
  );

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
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {loading ? (
             [...Array(4)].map((_, i) => <Skeleton key={i} className="h-[500px] w-full rounded-2xl" />)
          ) : (
            products.map((product) => renderProductCard(product))
          )}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
            <Carousel opts={{ loop: products.length > 1 }} className="w-full max-w-xs mx-auto">
                <CarouselContent>
                    {loading ? (
                        <CarouselItem><Skeleton className="h-[500px] w-full rounded-2xl" /></CarouselItem>
                    ) : (
                        products.map((product) => (
                            <CarouselItem key={product.id} className="basis-full">
                                <div className="p-1 h-full">
                                   {renderProductCard(product)}
                                </div>
                            </CarouselItem>
                        ))
                    )}
                </CarouselContent>
                 {products.length > 1 && (
                    <div className="flex justify-center items-center gap-4 mt-4">
                        <CarouselPrevious />
                        <CarouselNext />
                    </div>
                 )}
            </Carousel>
        </div>
        
         {products.length === 0 && !loading && (
            <div className="text-center text-muted-foreground bg-card p-8 rounded-lg">
                <p>Im Moment sind keine Produkte verfügbar. Schauen Sie bald wieder vorbei!</p>
            </div>
        )}
        
        <div className="text-center mt-12">
            <Button variant="outline" size="lg">{t('seeMore')}</Button>
        </div>

      </div>
    </section>
  );
}

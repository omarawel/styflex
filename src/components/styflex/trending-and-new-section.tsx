
'use client';

import { useLanguage } from "@/context/language-context";
import Image from "next/image";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import { getHomepageImages } from "@/lib/firebase/homepage-service";
import type { ImageType } from "@/app/admin/homepage-images/page";
import { Skeleton } from "../ui/skeleton";

type SalonCardProps = {
    name: string;
    location: string;
    imgSrc: string;
    hint: string;
    rating: number;
    reviews: number;
    category: string;
};

function SalonCard({ salon }: { salon: SalonCardProps }) {
    return (
        <div className="bg-card rounded-2xl shadow-lg overflow-hidden flex flex-col h-full border-2 border-primary/20">
            <div className="relative">
                <Image 
                    src={salon.imgSrc} 
                    alt={salon.name} 
                    width={400} 
                    height={250} 
                    data-ai-hint={salon.hint} 
                    className="w-full h-48 object-cover" 
                />
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-lg font-bold text-foreground mb-1 truncate">{salon.name}</h4>
                <div className="flex items-center text-sm text-muted-foreground mb-2">
                    <Star className="w-4 h-4 mr-1 text-yellow-500 fill-yellow-500" />
                    <span>{salon.rating.toFixed(1)} ({salon.reviews})</span>
                </div>
                <p className="text-muted-foreground text-sm mb-3 flex-grow truncate">{salon.location}</p>
                 <Badge variant="outline" className="w-fit">{salon.category}</Badge>
            </div>
        </div>
    )
}

function SalonSection({ title, defaultSalons, dbSalons }: { title: string, defaultSalons: SalonCardProps[], dbSalons: ImageType[] }) {
    const mergedSalons = defaultSalons.map((salon, index) => {
        const dbSalon = dbSalons?.[index];
        return dbSalon ? { ...salon, name: dbSalon.title, imgSrc: dbSalon.imgSrc, hint: dbSalon.hint } : salon;
    });

    return (
         <div>
            <h2 className="text-3xl font-bold mb-8 text-foreground">{title}</h2>
            {/* Desktop Grid */}
            <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mergedSalons.map((salon: SalonCardProps) => (
                <SalonCard key={salon.name} salon={salon} />
            ))}
            </div>
            {/* Mobile Carousel */}
            <div className="md:hidden">
                <Carousel opts={{ align: "start", loop: true }} className="w-full max-w-xs mx-auto">
                    <CarouselContent className="-ml-4">
                        {mergedSalons.map((salon: SalonCardProps) => (
                            <CarouselItem key={salon.name} className="pl-4 basis-full">
                                <SalonCard salon={salon} />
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
    )
}

function TrendingAndNewLoader() {
    return (
         <div className="space-y-16">
            <div>
                <Skeleton className="h-8 w-1/3 mb-8" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-72 w-full rounded-2xl" />)}
                </div>
            </div>
             <div>
                <Skeleton className="h-8 w-1/3 mb-8" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-72 w-full rounded-2xl" />)}
                </div>
            </div>
        </div>
    )
}


export function TrendingAndNewSection() {
  const { t } = useLanguage();
  const [imagesData, setImagesData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchImages() {
        const data = await getHomepageImages();
        setImagesData(data);
        setLoading(false);
    }
    fetchImages();
  }, []);

  if (loading) {
    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
                <TrendingAndNewLoader />
            </div>
        </section>
    );
  }
  
  const defaultNewSalons = t('newSalonsList');
  const dbNewSalons = imagesData?.trendingAndNew?.groups?.[0]?.images || [];
  
  const defaultTrendingSalons = t('trendingSalonsList');
  const dbTrendingSalons = imagesData?.trendingAndNew?.groups?.[1]?.images || [];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 space-y-16">
        <SalonSection title={t('newOnStyflex')} defaultSalons={defaultNewSalons} dbSalons={dbNewSalons} />
        <SalonSection title={t('trending')} defaultSalons={defaultTrendingSalons} dbSalons={dbTrendingSalons} />
      </div>
    </section>
  );
}

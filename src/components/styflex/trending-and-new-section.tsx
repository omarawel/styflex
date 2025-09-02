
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
import type { Salon } from "@/lib/types/salon";
import { getFeaturedSalonsFromDB } from "@/lib/firebase/salon-service";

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
    const { t } = useLanguage();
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
                    <span>{salon.rating.toFixed(1)} ({salon.reviews} {t('reviews')})</span>
                </div>
                <p className="text-muted-foreground text-sm mb-3 flex-grow truncate">{salon.location}</p>
                 <Badge variant="outline" className="w-fit">{salon.category}</Badge>
            </div>
        </div>
    )
}

function SalonSection({ title, dbSalons }: { title: string, dbSalons: Salon[] }) {
    
    // Convert Salon type to SalonCardProps type
    const salonsForDisplay: SalonCardProps[] = dbSalons.map(s => ({
        name: s.salonName,
        location: s.address || 'N/A',
        imgSrc: s.profilePictureUrl || "https://placehold.co/400x250",
        hint: s.salonName.toLowerCase(),
        rating: s.averageRating || 0,
        reviews: s.reviewCount || 0,
        category: s.specialties?.split(',')[0] || 'Salon',
    }));
    

    return (
         <div>
            <h2 className="text-3xl font-bold mb-8 text-foreground">{title}</h2>
            {/* Desktop Grid */}
            <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {salonsForDisplay.map((salon: SalonCardProps) => (
                <SalonCard key={salon.name} salon={salon} />
            ))}
            </div>
            {/* Mobile Carousel */}
            <div className="md:hidden">
                <Carousel opts={{ align: "start", loop: true }} className="w-full max-w-xs mx-auto">
                    <CarouselContent className="-ml-4">
                        {salonsForDisplay.map((salon: SalonCardProps) => (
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
  const [newSalons, setNewSalons] = useState<Salon[]>([]);
  const [trendingSalons, setTrendingSalons] = useState<Salon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAllSalons() {
        try {
            const [newSalonsData, trendingSalonsData] = await Promise.all([
                getFeaturedSalonsFromDB('new_on_styflex', 4),
                getFeaturedSalonsFromDB('trending', 4),
            ]);
            setNewSalons(newSalonsData);
            setTrendingSalons(trendingSalonsData);
        } catch (error) {
            console.error("Failed to fetch salons for Trending/New section:", error);
        } finally {
            setLoading(false);
        }
    }
    fetchAllSalons();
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
  

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 space-y-16">
        <SalonSection title={t('newOnStyflex')} dbSalons={newSalons} />
        <SalonSection title={t('trending')} dbSalons={trendingSalons} />
      </div>
    </section>
  );
}

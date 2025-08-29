
'use client';

import { useLanguage } from "@/context/language-context";
import Image from "next/image";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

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
        <div className="bg-card rounded-2xl shadow-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300 h-full border-2 border-primary/20">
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


export function TrendingAndNewSection() {
  const { t } = useLanguage();
  const newSalons = t('newSalonsList');
  const trendingSalons = t('trendingSalonsList');

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 space-y-16">
        
        {/* New on Styflex Section */}
        <div>
            <h2 className="text-3xl font-bold mb-8 text-foreground">
            {t('newOnStyflex')}
            </h2>
            
            {/* Desktop Grid */}
            <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newSalons.map((salon: SalonCardProps) => (
                <SalonCard key={salon.name} salon={salon} />
            ))}
            </div>

            {/* Mobile Carousel */}
            <div className="md:hidden">
                <Carousel opts={{ align: "start", loop: true }} className="w-full">
                    <CarouselContent className="-ml-4">
                        {newSalons.map((salon: SalonCardProps) => (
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


        {/* Trending Section */}
        <div>
            <h2 className="text-3xl font-bold mb-8 text-foreground">
            {t('trending')}
            </h2>
            
            {/* Desktop Grid */}
            <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingSalons.map((salon: SalonCardProps) => (
                <SalonCard key={salon.name} salon={salon} />
            ))}
            </div>

            {/* Mobile Carousel */}
            <div className="md:hidden">
                <Carousel opts={{ align: "start", loop: true }} className="w-full">
                    <CarouselContent className="-ml-4">
                        {trendingSalons.map((salon: SalonCardProps) => (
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

      </div>
    </section>
  );
}



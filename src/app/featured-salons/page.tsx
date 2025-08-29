
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Award, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/context/language-context";

export default function FeaturedSalonsPage() {
    const { t } = useLanguage();
    const featuredSalons = t('featuredSalonsList');

    const allSalons = [
        ...featuredSalons,
        {
            name: "Urban Style",
            location: "Hafen",
            imgSrc: "https://picsum.photos/400/250?random=34",
            hint: "urban salon cool",
            rating: 4.8,
            reviews: 130,
        },
        {
            name: "Beauty Palace",
            location: "Pempelfort",
            imgSrc: "https://picsum.photos/400/250?random=35",
            hint: "elegant beauty salon",
            rating: 4.9,
            reviews: 180,
        },
        {
            name: "Gentleman's Choice",
            location: "Unterbilk",
            imgSrc: "https://picsum.photos/400/250?random=36",
            hint: "classic barber interior",
            rating: 4.8,
            reviews: 112,
        },
    ];

  return (
    <div className="p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl md:text-4xl">{t('featuredSalonsTitle')}</CardTitle>
          <CardDescription>{t('featuredSalonsSubtitle')}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allSalons.map((salon: {name: string, location: string, imgSrc: string, hint: string, rating: number, reviews: number}) => (
                <div key={salon.name} className="bg-card rounded-2xl shadow-lg overflow-hidden flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
                <div className="relative">
                    <Image 
                        src={salon.imgSrc} 
                        alt={salon.name} 
                        width={400} 
                        height={250} 
                        data-ai-hint={salon.hint} 
                        className="w-full h-56 object-cover" 
                    />
                    <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                        <Award className="w-4 h-4 mr-1"/>
                        {t('topSalon')}
                    </Badge>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                    <h4 className="text-xl font-bold text-foreground mb-2">{salon.name}</h4>
                    <p className="text-muted-foreground text-sm mb-2">{salon.location}</p>
                    <div className="flex items-center text-sm text-muted-foreground mb-4">
                        <Star className="w-4 h-4 mr-1 text-yellow-500 fill-yellow-500" />
                        <span>{salon.rating} ({salon.reviews} {t('reviews')})</span>
                    </div>
                    <Button className="w-full mt-auto">{t('bookNow')}</Button>
                </div>
                </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

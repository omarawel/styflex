
'use client';

import { useLanguage } from "@/context/language-context";
import Image from "next/image";
import { useEffect, useState } from "react";
import { getHomepageImages } from "@/lib/firebase/homepage-service";
import { Skeleton } from "../ui/skeleton";
import type { ImageType } from "@/app/admin/homepage-images/page";
import Link from "next/link";

interface Platform {
    title: string;
    description: string;
    imgSrc: string;
    hint: string;
}

export function PlatformSection() {
  const { t } = useLanguage();
  const [platforms, setPlatforms] = useState<Platform[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPlatforms() {
      const imagesData = await getHomepageImages();
      const defaultPlatforms = t('platforms');
      const dbPlatforms: ImageType[] = imagesData?.platform?.images || [];
      
      const mergedPlatforms = defaultPlatforms.map((platform: Platform, index: number) => {
        const dbPlatform = dbPlatforms[index];
        return dbPlatform ? { ...platform, title: dbPlatform.title, imgSrc: dbPlatform.imgSrc, hint: dbPlatform.hint } : platform;
      });

      setPlatforms(mergedPlatforms);
      setLoading(false);
    }
    fetchPlatforms();
  }, [t]);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          {t('platformTitle')}
        </h2>
         <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          {t('platformSubtitle')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {loading ? (
            [...Array(3)].map((_, i) => (
                <div key={i} className="bg-card rounded-2xl shadow-md overflow-hidden border-2 border-primary/20">
                    <Skeleton className="w-full h-56" />
                    <div className="p-6 space-y-2">
                        <Skeleton className="h-6 w-1/2" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                </div>
            ))
          ) : (
            platforms.map((platform: {title: string, description: string, imgSrc: string, hint: string}) => (
              <Link href="/#benefits" key={platform.title} className="block rounded-2xl shadow-md overflow-hidden border-2 border-primary/20 bg-card hover:shadow-xl transition-shadow duration-300">
                <Image 
                  src={platform.imgSrc}
                  alt={platform.title}
                  width={400}
                  height={300}
                  data-ai-hint={platform.hint}
                  className="w-full h-56 object-cover" 
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">{platform.title}</h3>
                  <p className="text-muted-foreground">{platform.description}</p>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

      

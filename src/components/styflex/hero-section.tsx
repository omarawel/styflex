
'use client';

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import Image from "next/image";
import Link from "next/link";
import { PlayCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { getHomepageImages } from "@/lib/firebase/homepage-service";
import { Skeleton } from "../ui/skeleton";

export function HeroSection() {
  const { t } = useLanguage();
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchImage() {
      const imagesData = await getHomepageImages();
      if (imagesData?.hero?.images?.[0]?.imgSrc) {
        setImageUrl(imagesData.hero.images[0].imgSrc);
      } else {
        setImageUrl("https://images.unsplash.com/photo-1675034743339-0b0747047727?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8QmVhdXR5JTIwc2Fsb24lMjB8ZW58MHx8fHwxNzY0MzMyMTg5fDA&ixlib=rb-4.1.0&q=80&w=1080");
      }
      setLoading(false);
    }
    fetchImage();
  }, []);


  return (
    <section id="hero" className="relative flex items-center justify-center text-center bg-card py-16 md:py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
          {t('heroTitle')}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
          {t('heroSubtitle')}
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Button asChild size="lg" className="bg-foreground text-background hover:bg-foreground/80 text-lg font-medium">
            <Link href="/auth">{t('getStarted')}</Link>
          </Button>
          <Button asChild variant="link" size="lg" className="text-foreground hover:text-primary transition text-lg font-medium">
            <Link href="#">
              <PlayCircle className="w-6 h-6 mr-2" />
              {t('watchIntro')}
            </Link>
          </Button>
        </div>
        <div className="mt-12 w-full max-w-md mx-auto md:max-w-4xl">
           {loading ? (
             <Skeleton className="rounded-2xl w-full h-[300px] md:h-[400px] lg:h-[500px]" />
           ) : (
            <Image 
                src={imageUrl || "https://images.unsplash.com/photo-1675034743339-0b0747047727?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8QmVhdXR5JTIwc2Fsb24lMjB8ZW58MHx8fHwxNzY0MzMyMTg5fDA&ixlib=rb-4.1.0&q=80&w=1080"}
                alt={t('heroAlt')}
                width={1200}
                height={600}
                data-ai-hint="salon software"
                className="rounded-2xl shadow-lg w-full h-auto" 
                priority
            />
           )}
        </div>
      </div>
    </section>
  );
}

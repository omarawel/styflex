'use client';

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import Image from "next/image";
import Link from "next/link";
import { PlayCircle, ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { getHomepageImages } from "@/lib/firebase/homepage-service";
import { Skeleton } from "../ui/skeleton";
import { Badge } from "../ui/badge";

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
    <section id="hero" className="relative pt-12 pb-20 md:pt-24 md:pb-32 overflow-hidden bg-background">
      {/* Aurora Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 opacity-40 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[140px] animate-pulse"></div>
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-accent/15 rounded-full blur-[120px] animate-pulse [animation-delay:2s]"></div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto space-y-10">
          
          {/* Top Badge */}
          <Badge variant="secondary" className="px-5 py-2 rounded-full bg-primary/10 text-primary border-primary/20 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-700 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-[0.15em]">Die Beauty-Flatrate für Düsseldorf</span>
          </Badge>

          {/* Main Title */}
          <h1 className="text-5xl md:text-8xl font-black text-foreground leading-[1.05] tracking-tighter animate-in fade-in slide-in-from-bottom-6 duration-1000">
            {t('heroTitle').split(':').map((part: string, i: number) => (
              <span key={i} className={i === 1 ? "text-primary block" : "block"}>
                {part}
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            {t('heroSubtitle')}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-5 w-full pt-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
            <Button asChild size="lg" className="h-16 px-10 rounded-[1.25rem] text-lg font-bold shadow-[0_20px_50px_rgba(179,122,89,0.3)] hover:scale-105 transition-all duration-300 w-full sm:w-auto">
              <Link href="/auth" className="flex items-center gap-3">
                {t('getStarted')}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="lg" className="h-16 px-10 rounded-[1.25rem] text-lg font-semibold hover:bg-secondary transition-all w-full sm:w-auto border border-border/50">
              <Link href="#" className="flex items-center gap-3">
                <PlayCircle className="w-6 h-6 text-primary" />
                {t('watchIntro')}
              </Link>
            </Button>
          </div>

          {/* Main Visual */}
          <div className="relative w-full pt-20 animate-in fade-in zoom-in-95 duration-1000 delay-500">
            {/* Visual Frame */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-primary/20 via-transparent to-accent/20 rounded-[3rem] blur-3xl opacity-50"></div>
            <div className="relative bg-background border-[12px] border-background rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] overflow-hidden group">
              {loading ? (
                <Skeleton className="w-full aspect-[16/9]" />
              ) : (
                <Image 
                    src={imageUrl || "https://images.unsplash.com/photo-1675034743339-0b0747047727?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8QmVhdXR5JTIwc2Fsb24lMjB8ZW58MHx8fHwxNzY0MzMyMTg5fDA&ixlib=rb-4.1.0&q=80&w=1080"}
                    alt={t('heroAlt')}
                    width={1400}
                    height={780}
                    className="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-700" 
                    priority
                />
              )}
              {/* Inner Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
            </div>
            
            {/* Floating UI Cards */}
            <div className="absolute -left-6 top-1/4 bg-white/90 dark:bg-black/80 backdrop-blur-xl border border-white/20 p-5 rounded-[2rem] shadow-2xl hidden lg:flex items-center gap-4 animate-bounce [animation-duration:5s]">
              <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest leading-tight">Live Netzwerk</p>
                <p className="text-base font-bold">120+ Partner Salons</p>
              </div>
            </div>

            <div className="absolute -right-6 bottom-1/4 bg-white/90 dark:bg-black/80 backdrop-blur-xl border border-white/20 p-5 rounded-[2rem] shadow-2xl hidden lg:flex items-center gap-4 animate-bounce [animation-duration:6s] [animation-delay:1s]">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <ArrowRight className="w-6 h-6 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest leading-tight">Abo Vorteil</p>
                <p className="text-base font-bold">Bis zu 40% günstiger</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

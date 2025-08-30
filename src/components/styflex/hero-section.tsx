
'use client';

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import Image from "next/image";
import Link from "next/link";
import { PlayCircle } from "lucide-react";

export function HeroSection() {
  const { t } = useLanguage();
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
          <Button size="lg" className="bg-foreground text-background hover:bg-foreground/80 text-lg font-medium">
            {t('getStarted')}
          </Button>
          <Button asChild variant="link" size="lg" className="text-foreground hover:text-primary transition text-lg font-medium">
            <Link href="#">
              <PlayCircle className="w-6 h-6 mr-2" />
              {t('watchIntro')}
            </Link>
          </Button>
        </div>
        <div className="mt-12 w-full max-w-md mx-auto md:max-w-4xl">
          <Image 
            src="https://placehold.co/1200x600"
            alt={t('heroAlt')}
            width={1200}
            height={600}
            data-ai-hint="salon software"
            className="rounded-2xl shadow-lg w-full h-auto" 
          />
        </div>
      </div>
    </section>
  );
}

    

'use client';

import { useLanguage } from "@/context/language-context";
import Image from "next/image";

export function PlatformSection() {
  const { t } = useLanguage();
  const platforms = t('platforms');

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 text-foreground">
          {t('platformTitle')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {platforms.map((platform: {title: string, description: string, imgSrc: string, hint: string}) => (
            <div key={platform.title} className="bg-card rounded-2xl shadow-md overflow-hidden border-2 border-primary/20">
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


'use client';

import { useLanguage } from "@/context/language-context";
import Image from "next/image";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

export function IndustryChoice() {
  const { t } = useLanguage();
  const testimonials = t('testimonialsList');

  return (
    <section className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          {t('industryChoiceTitle')}
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          {t('industryChoiceSubtitle')}
        </p>
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="bg-card rounded-2xl p-6 shadow-md lg:w-1/2 border-2 border-primary/20">
            <p className="text-5xl font-bold text-primary mb-4">26%</p>
            <h3 className="text-xl font-bold text-foreground mb-2">{t('moreCustomers')}</h3>
            <p className="text-muted-foreground">
              {t('moreCustomersText')}
            </p>
          </div>
          <div className="bg-card rounded-2xl p-6 shadow-md flex flex-col lg:w-1/2 border-2 border-primary/20">
             <Carousel 
                opts={{ loop: true }}
                plugins={[
                    Autoplay({
                        delay: 5000,
                    }),
                ]}
                className="w-full"
            >
                <CarouselContent>
                    {testimonials.map((testimonial: { quote: string; author: string, imgSrc: string, hint: string }, index: number) => (
                        <CarouselItem key={index}>
                            <div className="flex flex-col h-full">
                                <div className="relative w-full h-48 mb-4">
                                    <Image 
                                        src={testimonial.imgSrc}
                                        alt={t('testimonialAlt')}
                                        layout="fill"
                                        objectFit="cover"
                                        data-ai-hint={testimonial.hint}
                                        className="rounded-lg"
                                    />
                                </div>
                                <blockquote className="text-muted-foreground italic flex-grow">
                                  "{testimonial.quote}"
                                </blockquote>
                                <p className="text-foreground font-medium mt-2">{testimonial.author}</p>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <div className="absolute -bottom-2 right-0 flex gap-2">
                    <CarouselPrevious className="static translate-y-0" />
                    <CarouselNext className="static translate-y-0" />
                </div>
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
}

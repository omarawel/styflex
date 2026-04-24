'use client';
import { Input } from "@/components/ui/input";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const staticCategories = [
    { id: 'salon', title: "Salon", imgSrc: "https://placehold.co/300x250", hint: "salon chair", alt: "Salon" },
    { id: 'barber', title: "Barber", imgSrc: "https://placehold.co/300x251", hint: "barber tools", alt: "Barber" },
    { id: 'haircolor', title: "Haarfarbe", imgSrc: "https://placehold.co/300x252", hint: "hair dye", alt: "Haarfarbe" },
    { id: 'styling', title: "Styling", imgSrc: "https://placehold.co/300x253", hint: "hairstyle", alt: "Styling" },
];

export function ServiceCategories() {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredCategories = staticCategories.filter((category) =>
    category.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderCategoryCard = (category: typeof staticCategories[0]) => (
      <Link href={`/#salons?search=${encodeURIComponent(category.title)}`} key={category.id} className="relative group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition transform hover:-translate-y-1 h-full block">
        <Image src={category.imgSrc} alt={category.alt || category.title} width={300} height={250} data-ai-hint={category.hint} className="w-full h-48 object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <p className="text-white text-xl font-bold">{category.title}</p>
        </div>
      </Link>
  );

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          Entdecken Sie Top-Beauty-Dienstleistungen
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          Finden Sie die perfekte Dienstleistung für sich, von Haarschnitten bis hin zu Wellness-Behandlungen.
        </p>
        <Input
          type="text"
          placeholder="Dienstleistungen suchen..."
          className="w-full max-w-md mx-auto block p-3 mb-8 rounded-full focus:ring-primary"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-2 gap-8 max-w-2xl mx-auto">
            {filteredCategories.map((category) => renderCategoryCard(category))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
            <Carousel opts={{ loop: filteredCategories.length > 1 }} className="w-full max-w-xs mx-auto">
                <CarouselContent>
                    {filteredCategories.map((category) => (
                        <CarouselItem key={category.id} className="basis-full">
                            <div className="p-1 h-full">
                               {renderCategoryCard(category)}
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                 {filteredCategories.length > 1 && (
                    <div className="flex justify-center items-center gap-4 mt-4">
                        <CarouselPrevious />
                        <CarouselNext />
                    </div>
                 )}
            </Carousel>
        </div>

      </div>
    </section>
  );
}

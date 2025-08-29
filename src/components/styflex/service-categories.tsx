'use client';
import { Input } from "@/components/ui/input";
import Image from "next/image";
import React from "react";

const allCategories = [
  { name: "Salon", imgSrc: "https://picsum.photos/300/250", hint: "salon chair" },
  { name: "Barber", imgSrc: "https://picsum.photos/300/251", hint: "barber tools" },
  { name: "Haarfarbe", imgSrc: "https://picsum.photos/300/252", hint: "hair dye" },
  { name: "Styling", imgSrc: "https://picsum.photos/300/253", hint: "hairstyle" },
];

export function ServiceCategories() {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredCategories = allCategories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          Entdecken Sie Beauty-Dienstleistungen in Düsseldorf
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          Finden Sie die perfekte Dienstleistung für sich, von Haarschnitten bis hin zu Wellness-Behandlungen, alles in Düsseldorf.
        </p>
        <Input
          type="text"
          placeholder="Dienstleistungen suchen..."
          className="w-full max-w-md mx-auto block p-3 mb-8 rounded-full focus:ring-primary"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {filteredCategories.map((category) => (
            <div key={category.name} className="relative group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
              <Image src={category.imgSrc} alt={category.name} width={300} height={250} data-ai-hint={category.hint} className="w-full h-48 object-cover" />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <p className="text-white text-xl font-bold">{category.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/context/language-context";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { getHomepageImages } from "@/lib/firebase/homepage-service";
import { Skeleton } from "../ui/skeleton";
import type { ImageType } from "@/app/admin/homepage-images/page";
import Link from "next/link";

export function ServiceCategories() {
  const [searchTerm, setSearchTerm] = React.useState('');
  const { t } = useLanguage();
  const [categories, setCategories] = useState<ImageType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategories() {
      setLoading(true);
      try {
        const imagesData = await getHomepageImages();
        const dbCategories = imagesData?.serviceCategories?.images;
        
        if (dbCategories && dbCategories.length > 0) {
          setCategories(dbCategories);
        } else {
          // Fallback to translations if DB is empty or fails
          setCategories(t('serviceCategoriesList'));
        }
      } catch (error) {
        console.error("Failed to fetch service categories, using fallback.", error);
        setCategories(t('serviceCategoriesList'));
      } finally {
        setLoading(false);
      }
    }
    fetchCategories();
  }, [t]);

  const allCategories = (categories || []).map(cat => ({
    id: cat.id || cat.title,
    name: cat.title,
    imgSrc: cat.imgSrc,
    hint: cat.hint || cat.title.toLowerCase(),
  }));
  
  const filteredCategories = allCategories.filter((category: {name: string}) =>
    category.name && category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          {t('serviceCategoriesTitle')}
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          {t('serviceCategoriesSubtitle')}
        </p>
        <Input
          type="text"
          placeholder={t('searchServicesPlaceholder')}
          className="w-full max-w-md mx-auto block p-3 mb-8 rounded-full focus:ring-primary"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {loading ? (
            [...Array(4)].map((_, i) => <Skeleton key={i} className="w-full h-48 rounded-2xl" />)
          ) : (
            filteredCategories.map((category) => (
              <Link href={`/#salons?search=${encodeURIComponent(category.name)}`} key={category.id} className="relative group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
                <Image src={category.imgSrc} alt={category.name} width={300} height={250} data-ai-hint={category.hint} className="w-full h-48 object-cover" />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                  <p className="text-white text-xl font-bold">{category.name}</p>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

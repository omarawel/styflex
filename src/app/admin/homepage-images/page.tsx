
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import { Upload, X, PlusCircle, Loader2 } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { getHomepageImages, updateHomepageImages } from "@/lib/firebase/homepage-service";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { uploadImage } from "@/lib/firebase/storage-service";

export type ImageType = { id: string; title: string; alt?: string; imgSrc: string; hint: string };

type ImageSection = {
    title: string;
    images: ImageType[];
    description?: undefined;
    groups?: undefined;
}

type GroupedImageSection = {
    title: string;
    description: string;
    groups: {
        title: string;
        images: ImageType[];
    }[];
    images?: undefined;
}

type SectionsType = {
    logo: ImageSection;
    hero: ImageSection;
    serviceCategories: ImageSection;
    featuredSalons: ImageSection;
    trendingAndNew: GroupedImageSection;
    platform: ImageSection;
    industryChoice: ImageSection;
    payments: ImageSection;
    vip: ImageSection;
    shop: ImageSection;
    premierSalons: ImageSection;
};


const initialSectionsData: SectionsType = {
  logo: {
    title: "Logo",
    images: [
        { id: "logo-main", title: "Seiten-Logo", alt: "StyFlex Logo", imgSrc: "https://dl.dropboxusercontent.com/scl/fi/iufxmg8xfsptkuw16fgc9/1762879327353.jpg?rlkey=kk0rwpldjdu3dophuue2yrohm&dl=1", hint: "company logo" }
    ]
  },
  hero: {
    title: "Hero Section",
    images: [
        { id: "hero-main", title: "Hero Image", alt: "Hero Image Alt", imgSrc: "https://images.unsplash.com/photo-1675034743339-0b0747047727", hint: "salon software" }
    ]
  },
  serviceCategories: {
      title: "Top-Beauty-Dienstleistungen",
      images: [
          { id: "cat-salon", title: "Salon", alt: "Salon Alt", imgSrc: "https://placehold.co/300x250", hint: "salon chair" },
          { id: "cat-barber", title: "Barber", alt: "Barber Alt", imgSrc: "https://placehold.co/300x250", hint: "barber tools" },
          { id: "cat-haircolor", title: "Haarfarbe", alt: "Haarfarbe Alt", imgSrc: "https://placehold.co/300x250", hint: "hair dye" },
          { id: "cat-styling", title: "Styling", alt: "Styling Alt", imgSrc: "https://placehold.co/300x250", hint: "hairstyle" },
      ]
  },
  featuredSalons: {
      title: "Unsere Top Salons",
      images: [
          { id: "feat-luxury", title: "Luxury Cuts", alt: "Luxury Cuts Alt", imgSrc: "https://placehold.co/400x250", hint: "luxury salon interior" },
          { id: "feat-modern", title: "The Modern Barber", alt: "The Modern Barber Alt", imgSrc: "https://placehold.co/400x250", hint: "modern barber smiling" },
          { id: "feat-colorista", title: "Colorista Studio", alt: "Colorista Studio Alt", imgSrc: "https://placehold.co/400x250", hint: "hair color specialist" },
      ]
  },
  trendingAndNew: {
      title: "Neu & Trending",
      description: "Bilder für 'Neu bei Styflex' und 'Trending'",
      groups: [
          { 
              title: "Neu bei Styflex",
              images: [
                  { id: "new-nails", title: "Debbie Beck - Nails", alt: "Debbie Beck - Nails Alt", imgSrc: "https://placehold.co/400x250", hint: "nail salon interior" },
                  { id: "new-ivan", title: "Ivan Martynov Hair", alt: "Ivan Martynov Hair Alt", imgSrc: "https://placehold.co/400x250", hint: "modern hair salon" },
                  { id: "new-classic", title: "The Classic Cut", alt: "The Classic Cut Alt", imgSrc: "https://placehold.co/400x250", hint: "classic barbershop" },
                  { id: "new-wellness", title: "Wellness Oase", alt: "Wellness Oase Alt", imgSrc: "https://placehold.co/400x250", hint: "spa relaxing" },
              ]
          },
          {
              title: "Trending",
              images: [
                  { id: "trend-ginis", title: "Ginis Nails", alt: "Ginis Nails Alt", imgSrc: "https://placehold.co/400x250", hint: "pedicure chairs" },
                  { id: "trend-retro", title: "Retro 36 Barber", alt: "Retro 36 Barber Alt", imgSrc: "https://placehold.co/400x250", hint: "retro barber chair" },
                  { id: "trend-urban", title: "Urban Hair", alt: "Urban Hair Alt", imgSrc: "https://placehold.co/400x250", hint: "urban hair salon" },
                  { id: "trend-lounge", title: "Beauty Lounge", alt: "Beauty Lounge Alt", imgSrc: "https://placehold.co/400x250", hint: "elegant beauty lounge" },
              ]
          }
      ]
  },
  platform: {
    title: "Eine Plattform für alle",
    images: [
      { id: "platform-salon", title: "Salon", alt: "Platform - Salon Alt", imgSrc: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f", hint: "salon interior" },
      { id: "platform-barber", title: "Barber", alt: "Platform - Barber Alt", imgSrc: "https://images.unsplash.com/photo-1536520002442-39764a41e987", hint: "barber shop" },
      { id: "platform-customer", title: "Kunden", alt: "Platform - Customer Alt", imgSrc: "https://images.unsplash.com/photo-1647140655214-e4a2d914971f", hint: "customer smiling" },
    ]
  },
  industryChoice: {
      title: "Die bevorzugte Wahl der Branche",
      images: [
          { id: "industry-testimonial", title: "Testimonial Image", alt: "Testimonial Image Alt", imgSrc: "https://placehold.co/400x200", hint: "happy customer" }
      ]
  },
  payments: {
    title: "Zahlungen Section",
    images: [
        { id: "payments-main", title: "Payments Image", alt: "Payments Image Alt", imgSrc: "https://images.unsplash.com/photo-1563013544-824ae1b704d3", hint: "payment terminal" }
    ]
  },
  vip: {
    title: "VIP Service Section",
    images: [
        { id: "vip-main", title: "VIP Image", alt: "VIP Image Alt", imgSrc: "https://images.unsplash.com/photo-1633681138600-295fcd688876", hint: "luxury beauty" }
    ]
  },
  shop: {
      title: "Beauty Essentials Shop",
      images: [
          { id: "shop-wella", title: "Wella Organic Shampoo", alt: "Wella Organic Shampoo Alt", imgSrc: "https://placehold.co/400x300", hint: "shampoo bottle" },
          { id: "shop-schwarzkopf", title: "Schwarzkopf Styling Gel", alt: "Schwarzkopf Styling Gel Alt", imgSrc: "https://placehold.co/400x300", hint: "hair gel" },
          { id: "shop-nivea", title: "Nivea Facial Cleanser", alt: "Nivea Facial Cleanser Alt", imgSrc: "https://placehold.co/400x300", hint: "face cleanser" },
      ]
  },
  premierSalons: {
      title: "Entdecke Premier Salons",
      images: [
          { id: "premier-glam", title: "Glam Studio Altstadt", alt: "Glam Studio Altstadt Alt", imgSrc: "https://placehold.co/300x200", hint: "modern salon" },
          { id: "premier-chic", title: "Chic Salon Oberkassel", alt: "Chic Salon Oberkassel Alt", imgSrc: "https://placehold.co/300x200", hint: "classy salon" },
          { id: "premier-elegance", title: "Elegance Spa Flingern", alt: "Elegance Spa Flingern Alt", imgSrc: "https://placehold.co/300x200", hint: "spa interior" },
      ]
  }
};


function ImageCard({ image, onImageChange, onHintChange, onFieldChange, onRemove, isUploading }: { image: ImageType; onImageChange: (id: string, file: File) => void; onHintChange: (id: string, newHint: string) => void; onFieldChange: (id: string, field: 'title' | 'alt' | 'imgSrc', value: string) => void; onRemove?: (id: string) => void; isUploading?: boolean; }) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleButtonClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onImageChange(image.id, file);
        }
    };

    return (
        <div className="space-y-4 p-4 border rounded-lg relative">
            {onRemove && (
                 <Button variant="ghost" size="icon" className="absolute top-2 right-2 z-10 h-6 w-6" onClick={() => onRemove(image.id)}>
                    <X className="h-4 w-4" />
                </Button>
            )}
            <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-muted flex items-center justify-center shadow-sm">
                {isUploading ? (
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                ) : (
                    <Image src={image.imgSrc.trim() || 'https://placehold.co/400x300'} alt={image.alt || image.title} fill className="object-contain" />
                )}
            </div>
            <div className="space-y-2">
                <Label htmlFor={`url-${image.id}`}>Bild-URL</Label>
                <Input id={`url-${image.id}`} value={image.imgSrc} onChange={(e) => onFieldChange(image.id, 'imgSrc', e.target.value)} placeholder="https://example.com/image.png" disabled={isUploading} />
            </div>
            <div className="space-y-2">
                <Label htmlFor={`title-${image.id}`}>Titel</Label>
                <Input id={`title-${image.id}`} value={image.title} onChange={(e) => onFieldChange(image.id, 'title', e.target.value)} />
            </div>
            <div className="space-y-2">
                <Label htmlFor={`alt-${image.id}`}>Alternativer Text (für SEO)</Label>
                <Input id={`alt-${image.id}`} value={image.alt || ''} onChange={(e) => onFieldChange(image.id, 'alt', e.target.value)} />
            </div>
            <div className="space-y-2">
                <Label htmlFor={`hint-${image.id}`}>AI Hint</Label>
                <Input id={`hint-${image.id}`} value={image.hint} onChange={(e) => onHintChange(image.id, e.target.value)} />
            </div>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
            <Button variant="outline" size="sm" className="w-full" onClick={handleButtonClick} disabled={isUploading}>
                <Upload className="mr-2 h-4 w-4" />
                Bild hochladen
            </Button>
        </div>
    );
}

function SectionCard({ section, children, onSave, isSaving, onAdd, addLabel }: { section: { title: string, description?: string }, children: React.ReactNode, onSave: () => void, isSaving: boolean, onAdd?: () => void, addLabel?: string }) {
    return (
        <Card>
            <CardHeader className="flex flex-row justify-between items-start">
                <div>
                    <CardTitle>{section.title}</CardTitle>
                    {section.description && <CardDescription>{section.description}</CardDescription>}
                </div>
                {onAdd && (
                    <Button variant="outline" onClick={onAdd}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        {addLabel || "Hinzufügen"}
                    </Button>
                )}
            </CardHeader>
            <CardContent>
                {children}
            </CardContent>
            <CardFooter>
                <Button onClick={onSave} disabled={isSaving}>
                    {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Änderungen speichern
                </Button>
            </CardFooter>
        </Card>
    )
}

function AdminHomepageImagesPageLoader() {
  return (
    <div className="p-4 md:p-8 space-y-8">
      {[...Array(5)].map((_, i) => (
        <Card key={i}>
            <CardHeader>
                <Skeleton className="h-8 w-1/2" />
                <Skeleton className="h-4 w-3/4 mt-2" />
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Skeleton className="h-64 w-full" />
                    <Skeleton className="h-64 w-full" />
                    <Skeleton className="h-64 w-full" />
                </div>
            </CardContent>
        </Card>
      ))}
    </div>
  )
}


export default function AdminHomepageImagesPage() {
  const [sections, setSections] = useState<SectionsType | null>(null);
  const [isSaving, setIsSaving] = useState<Record<string, boolean>>({});
  const [uploadingImageId, setUploadingImageId] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    async function loadData() {
        const data = await getHomepageImages();
        if (data) {
            const mergedData = { ...initialSectionsData, ...data as Partial<SectionsType> };
            setSections(mergedData);
        } else {
            setSections(initialSectionsData);
        }
    }
    loadData();
  }, []);
  
  const handleStateChange = (updater: (prev: SectionsType) => SectionsType) => {
    setSections(prev => {
        if (!prev) return null;
        return updater(prev);
    });
  };

  const updateImageField = (id: string, field: keyof ImageType | 'imgSrc', value: string) => {
      handleStateChange(prevSections => {
          const newSections = JSON.parse(JSON.stringify(prevSections));
          for (const key in newSections) {
              const section = newSections[key as keyof SectionsType] as any;
              if (section.images) {
                  const imageIndex = section.images.findIndex((img: ImageType) => img.id === id);
                  if (imageIndex > -1) { section.images[imageIndex][field] = value; return newSections; }
              }
              if (section.groups) {
                  for (const group of section.groups) {
                       const imageIndex = group.images.findIndex((img: ImageType) => img.id === id);
                       if (imageIndex > -1) { group.images[imageIndex][field] = value; return newSections; }
                  }
              }
          }
          return newSections;
      });
  };

  const handleImageUpload = async (id: string, file: File) => {
      setUploadingImageId(id);
      try {
          const url = await uploadImage(`homepage/${id}_${Date.now()}`, file);
          updateImageField(id, 'imgSrc', url);
          toast({ title: "Hochgeladen", description: "Bild wurde erfolgreich hochgeladen." });
      } catch (error) {
          toast({ title: "Fehler", description: "Upload fehlgeschlagen.", variant: "destructive" });
      } finally {
          setUploadingImageId(null);
      }
  };

  const handleHintChange = (id: string, newHint: string) => updateImageField(id, 'hint', newHint);
  const handleFieldChange = (id: string, field: 'title' | 'alt' | 'imgSrc', value: string) => updateImageField(id, field, value);

  const handleAddImage = (sectionKey: keyof SectionsType) => {
      handleStateChange(prev => {
          const newSections = JSON.parse(JSON.stringify(prev));
          const newImage: ImageType = {
              id: `cat-${Date.now()}`,
              title: "Neue Kategorie",
              alt: "Neue Kategorie",
              imgSrc: "https://placehold.co/300x250",
              hint: "new category"
          };
          (newSections[sectionKey] as ImageSection).images.push(newImage);
          return newSections;
      });
  };

  const handleRemoveImage = (sectionKey: keyof SectionsType, imageId: string) => {
      handleStateChange(prev => {
          const newSections = JSON.parse(JSON.stringify(prev));
          const section = newSections[sectionKey] as ImageSection;
          section.images = section.images.filter(img => img.id !== imageId);
          return newSections;
      });
  };

  const handleSave = async (sectionKey: keyof SectionsType) => {
    if (!sections) return;

    setIsSaving(prev => ({ ...prev, [sectionKey]: true }));
    try {
        const sectionData = sections[sectionKey];
        await updateHomepageImages({ [sectionKey]: sectionData });
        toast({
            title: "Gespeichert!",
            description: `Die Änderungen für "${sectionData.title}" wurden erfolgreich gespeichert.`,
        });
        
        const updatedData = await getHomepageImages();
         if (updatedData) {
            const mergedData = { ...sections, ...updatedData as Partial<SectionsType> };
            setSections(mergedData);
        }

    } catch (error) {
         toast({
            title: "Fehler",
            description: "Die Änderungen konnten nicht gespeichert werden.",
            variant: "destructive",
        });
    } finally {
        setIsSaving(prev => ({ ...prev, [sectionKey]: false }));
    }
  };
  
  if (!sections) {
    return <AdminHomepageImagesPageLoader />;
  }

  return (
    <div className="p-4 md:p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Homepage-Bilder verwalten</h1>
          <p className="text-muted-foreground">Bearbeiten Sie hier die Bilder und das Logo der Startseite.</p>
        </div>
      </div>

      <div className="space-y-8">

        <SectionCard section={sections.logo} onSave={() => handleSave('logo')} isSaving={isSaving.logo || false}>
            <ImageCard image={sections.logo.images[0]} onImageChange={handleImageUpload} onHintChange={handleHintChange} onFieldChange={handleFieldChange} isUploading={uploadingImageId === sections.logo.images[0].id} />
        </SectionCard>

        <SectionCard section={sections.hero} onSave={() => handleSave('hero')} isSaving={isSaving.hero || false}>
            <ImageCard image={sections.hero.images[0]} onImageChange={handleImageUpload} onHintChange={handleHintChange} onFieldChange={handleFieldChange} isUploading={uploadingImageId === sections.hero.images[0].id} />
        </SectionCard>
        
        <SectionCard 
            section={sections.serviceCategories} 
            onSave={() => handleSave('serviceCategories')} 
            isSaving={isSaving.serviceCategories || false}
            onAdd={() => handleAddImage('serviceCategories')}
            addLabel="Kategorie hinzufügen"
        >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {sections.serviceCategories.images.map(image => 
                    <ImageCard 
                        key={image.id} 
                        image={image} 
                        onImageChange={handleImageUpload} 
                        onHintChange={handleHintChange} 
                        onFieldChange={handleFieldChange} 
                        onRemove={(id) => handleRemoveImage('serviceCategories', id)}
                        isUploading={uploadingImageId === image.id}
                    />
                )}
            </div>
        </SectionCard>
        
        <SectionCard section={sections.featuredSalons} onSave={() => handleSave('featuredSalons')} isSaving={isSaving.featuredSalons || false}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {sections.featuredSalons.images.map(image => <ImageCard key={image.id} image={image} onImageChange={handleImageUpload} onHintChange={handleHintChange} onFieldChange={handleFieldChange} isUploading={uploadingImageId === image.id} />)}
            </div>
        </SectionCard>
        
        <SectionCard section={sections.trendingAndNew} onSave={() => handleSave('trendingAndNew')} isSaving={isSaving.trendingAndNew || false}>
            {sections.trendingAndNew.groups.map(group => (
                <div key={group.title} className="mb-8 last:mb-0">
                    <h3 className="text-lg font-semibold mb-4 border-b pb-2">{group.title}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {group.images.map(image => <ImageCard key={image.id} image={image} onImageChange={handleImageUpload} onHintChange={handleHintChange} onFieldChange={handleFieldChange} isUploading={uploadingImageId === image.id} />)}
                    </div>
                </div>
            ))}
        </SectionCard>
        
        <SectionCard section={sections.platform} onSave={() => handleSave('platform')} isSaving={isSaving.platform || false}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {sections.platform.images.map(image => <ImageCard key={image.id} image={image} onImageChange={handleImageUpload} onHintChange={handleHintChange} onFieldChange={handleFieldChange} isUploading={uploadingImageId === image.id} />)}
            </div>
        </SectionCard>
        
        <SectionCard section={sections.industryChoice} onSave={() => handleSave('industryChoice')} isSaving={isSaving.industryChoice || false}>
             <ImageCard image={sections.industryChoice.images[0]} onImageChange={handleImageUpload} onHintChange={handleHintChange} onFieldChange={handleFieldChange} isUploading={uploadingImageId === sections.industryChoice.images[0].id} />
        </SectionCard>

        <SectionCard section={sections.payments} onSave={() => handleSave('payments')} isSaving={isSaving.payments || false}>
             <ImageCard image={sections.payments.images[0]} onImageChange={handleImageUpload} onHintChange={handleHintChange} onFieldChange={handleFieldChange} isUploading={uploadingImageId === sections.payments.images[0].id} />
        </SectionCard>

        <SectionCard section={sections.vip} onSave={() => handleSave('vip')} isSaving={isSaving.vip || false}>
             <ImageCard image={sections.vip.images[0]} onImageChange={handleImageUpload} onHintChange={handleHintChange} onFieldChange={handleFieldChange} isUploading={uploadingImageId === sections.vip.images[0].id} />
        </SectionCard>
        
        <SectionCard section={sections.shop} onSave={() => handleSave('shop')} isSaving={isSaving.shop || false}>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {sections.shop.images.map(image => <ImageCard key={image.id} image={image} onImageChange={handleImageUpload} onHintChange={handleHintChange} onFieldChange={handleFieldChange} isUploading={uploadingImageId === image.id} />)}
            </div>
        </SectionCard>

        <SectionCard section={sections.premierSalons} onSave={() => handleSave('premierSalons')} isSaving={isSaving.premierSalons || false}>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {sections.premierSalons.images.map(image => <ImageCard key={image.id} image={image} onImageChange={handleImageUpload} onHintChange={handleHintChange} onFieldChange={handleFieldChange} isUploading={uploadingImageId === image.id} />)}
            </div>
        </SectionCard>

      </div>
    </div>
  );
}

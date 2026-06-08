
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from "@/components/ui/badge";
import { Check, Star, Upload, X, Loader2 } from "lucide-react";
import { ServiceManager } from "@/components/settings/service-manager";
import { useAuth } from "@/context/auth-context";
import { Skeleton } from "@/components/ui/skeleton";
import React, { useEffect, useState, useRef } from "react";
import { updateSalonProfile } from "@/lib/firebase/salon-service";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { uploadImage } from "@/lib/firebase/storage-service";

const timeOptions = [
    'geschlossen', '08:00 - 17:00', '09:00 - 18:00', '10:00 - 19:00', '11:00 - 20:00',
];

const initialOpeningHours = {
    monday: '09:00 - 18:00',
    tuesday: '09:00 - 18:00',
    wednesday: '09:00 - 18:00',
    thursday: '09:00 - 18:00',
    friday: '09:00 - 18:00',
    saturday: '10:00 - 16:00',
    sunday: 'geschlossen',
};

type ProfileData = {
    salonName: string;
    address: string;
    phone: string;
    website: string;
    description: string;
    specialties: string;
    profilePictureUrl: string;
    galleryImageUrls: (string | null)[];
};

type OpeningHours = typeof initialOpeningHours;

function ImageUploader({ label, imageUrl, onImageChange, onImageRemove, isUploading }: { label: string, imageUrl: string | null, onImageChange: (file: File) => void, onImageRemove: () => void, isUploading?: boolean }) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            onImageChange(file);
        }
    };

    return (
        <div className="space-y-2">
            <Label>{label}</Label>
            <div className="flex items-center gap-4 p-2 border rounded-lg">
                <div className="relative w-[120px] h-[90px] rounded-md overflow-hidden bg-muted flex items-center justify-center">
                    {isUploading ? (
                        <Loader2 className="w-6 h-6 animate-spin text-primary" />
                    ) : imageUrl ? (
                        <Image
                            src={imageUrl}
                            alt={label}
                            fill
                            className="object-cover"
                        />
                    ) : (
                        <Upload className="w-6 h-6 text-muted-foreground" />
                    )}
                </div>
                <div className="flex-1 space-y-2">
                    <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                    <Button type="button" variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()} disabled={isUploading}>
                        <Upload className="mr-2 h-4 w-4" />
                        {imageUrl ? 'Bild ändern' : 'Bild hochladen'}
                    </Button>
                     {imageUrl && !isUploading && (
                        <Button type="button" variant="destructive" size="sm" className="w-full" onClick={onImageRemove}>
                            <X className="mr-2 h-4 w-4" />
                            Bild entfernen
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function SettingsPage() {
    const { user, loading, refreshUser } = useAuth();
    const { toast } = useToast();
    
    const [profileData, setProfileData] = useState<ProfileData>({
        salonName: '',
        address: '',
        phone: '',
        website: '',
        description: '',
        specialties: '',
        profilePictureUrl: '',
        galleryImageUrls: [null, null, null],
    });
    const [openingHours, setOpeningHours] = useState<OpeningHours>(initialOpeningHours);
    const [isSaving, setIsSaving] = useState(false);
    const [uploadingField, setUploadingField] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState("master-data");

    useEffect(() => {
        if (user) {
            setProfileData({
                salonName: user.salonName || '',
                address: user.address || '',
                phone: user.phone || '',
                website: user.website || '',
                description: user.description || '',
                specialties: user.specialties || '',
                profilePictureUrl: user.profilePictureUrl || '',
                galleryImageUrls: Array.isArray(user.galleryImageUrls) 
                    ? [...user.galleryImageUrls, ...Array(3 - user.galleryImageUrls.length).fill(null)].slice(0, 3) 
                    : [null, null, null],
            });
            setOpeningHours(user.openingHours || initialOpeningHours);
        }
    }, [user]);

    const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setProfileData(prev => ({ ...prev, [id]: value }));
    };
    
    const handleProfilePictureUpload = async (file: File) => {
        if (!user) return;
        setUploadingField('profilePicture');
        try {
            const url = await uploadImage(`uploads/${user.uid}/profile_${Date.now()}`, file);
            setProfileData(prev => ({ ...prev, profilePictureUrl: url }));
            toast({ title: "Hochgeladen!", description: "Profilbild wurde aktualisiert." });
        } catch (error) {
            toast({ title: "Fehler", description: "Bild konnte nicht hochgeladen werden.", variant: "destructive" });
        } finally {
            setUploadingField(null);
        }
    };
    
    const handleGalleryImageUpload = async (index: number, file: File) => {
        if (!user) return;
        setUploadingField(`gallery-${index}`);
        try {
            const url = await uploadImage(`uploads/${user.uid}/gallery_${index}_${Date.now()}`, file);
            setProfileData(prev => {
                const newGallery = [...prev.galleryImageUrls];
                newGallery[index] = url;
                return { ...prev, galleryImageUrls: newGallery };
            });
            toast({ title: "Hochgeladen!", description: "Galeriebild wurde aktualisiert." });
        } catch (error) {
            toast({ title: "Fehler", description: "Bild konnte nicht hochgeladen werden.", variant: "destructive" });
        } finally {
            setUploadingField(null);
        }
    };

    const handleGalleryImageRemove = (index: number) => {
        setProfileData(prev => {
            const newGallery = [...prev.galleryImageUrls];
            newGallery[index] = null;
            return { ...prev, galleryImageUrls: newGallery };
        });
    };

    const handleOpeningHoursChange = (day: keyof OpeningHours, value: string) => {
        setOpeningHours(prev => ({ ...prev, [day]: value }));
    };

    const handleSave = async (formType: 'master-data' | 'public-profile' | 'hours') => {
        if (!user) return;

        setIsSaving(true);
        try {
            let dataToSave: any = {};
            let requiresApproval = false;
            let toastMessage = "Ihre Änderungen wurden erfolgreich gespeichert.";

            if (formType === 'master-data') {
                dataToSave = {
                    salonName: profileData.salonName,
                    address: profileData.address,
                    phone: profileData.phone,
                    website: profileData.website,
                };
            } else if (formType === 'public-profile') {
                 dataToSave = { 
                    description: profileData.description,
                    specialties: profileData.specialties,
                    profilePictureUrl: profileData.profilePictureUrl,
                    galleryImageUrls: profileData.galleryImageUrls.filter(url => url !== null),
                };
                requiresApproval = true;
                toastMessage = "Ihre Änderungen wurden erfolgreich zur Überprüfung eingereicht.";
            } else if (formType === 'hours') {
                dataToSave = { openingHours };
            }

            await updateSalonProfile(user.uid, dataToSave, requiresApproval);
            await refreshUser();

            toast({
                title: "Gespeichert!",
                description: toastMessage,
            });
        } catch (error) {
            toast({
                title: "Fehler",
                description: "Ihre Änderungen konnten nicht gespeichert werden.",
                variant: "destructive",
            });
        } finally {
            setIsSaving(false);
        }
    };


    if (loading || !user) {
        return (
            <div className="p-4 md:p-8">
                 <div className="max-w-6xl mx-auto">
                    <div className="mb-8">
                        <Skeleton className="h-8 w-1/2 mb-2" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                         <div className="md:col-span-1 space-y-2">
                             <Skeleton className="h-10 w-full" />
                             <Skeleton className="h-10 w-full" />
                             <Skeleton className="h-10 w-full" />
                             <Skeleton className="h-10 w-full" />
                         </div>
                         <div className="md:col-span-4">
                             <Skeleton className="h-96 w-full" />
                         </div>
                     </div>
                 </div>
            </div>
        )
    }

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
            <h1 className="text-3xl font-bold">Salon-Einstellungen</h1>
            <p className="text-muted-foreground">Verwalten Sie hier Ihr öffentliches Profil und Ihre Salon-Details.</p>
        </div>
        <Tabs value={activeTab} onValueChange={setActiveTab} orientation="vertical" className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <TabsList className="md:col-span-1 flex flex-col h-auto items-stretch bg-transparent p-0 border-0">
                <TabsTrigger value="master-data" className="justify-start">Stammdaten</TabsTrigger>
                <TabsTrigger value="public-profile" className="justify-start">Öffentliches Profil</TabsTrigger>
                <TabsTrigger value="services" className="justify-start">Dienstleistungen</TabsTrigger>
                <TabsTrigger value="hours" className="justify-start">Öffnungszeiten</TabsTrigger>
                <TabsTrigger value="subscription" className="justify-start">Abonnement & Badge</TabsTrigger>
            </TabsList>
            <div className="md:col-span-4">
                <TabsContent value="master-data">
                    <Card>
                    <CardHeader>
                        <CardTitle>Stammdaten</CardTitle>
                        <CardDescription>Diese Informationen werden für die Verwaltung Ihres Kontos verwendet.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="salonName">Name des Salons</Label>
                            <Input id="salonName" value={profileData.salonName} onChange={handleProfileChange} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="address">Adresse</Label>
                            <Input id="address" value={profileData.address} onChange={handleProfileChange} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="phone">Telefonnummer</Label>
                                <Input id="phone" type="tel" value={profileData.phone} onChange={handleProfileChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="website">Webseite</Label>
                                <Input id="website" type="url" value={profileData.website} onChange={handleProfileChange} />
                            </div>
                        </div>
                    </CardContent>
                     <CardFooter className="flex justify-end">
                        <Button onClick={() => handleSave('master-data')} disabled={isSaving}>
                            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Änderungen speichern
                        </Button>
                    </CardFooter>
                    </Card>
                </TabsContent>
                <TabsContent value="public-profile">
                    <Card>
                    <CardHeader>
                        <CardTitle>Öffentliches Profil</CardTitle>
                        <CardDescription>Diese Informationen werden öffentlich angezeigt, nachdem sie vom Admin genehmigt wurden.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="description">Beschreibung</Label>
                            <Textarea 
                                id="description" 
                                value={profileData.description} 
                                onChange={handleProfileChange} 
                                rows={4}
                             />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="specialties">Spezialgebiete (durch Komma getrennt)</Label>
                            <Input id="specialties" value={profileData.specialties} onChange={handleProfileChange} placeholder="z.B. Balayage, Herrenhaarschnitt" />
                        </div>
                        
                        <ImageUploader 
                            label="Profilbild (für die Salon-Karte)" 
                            imageUrl={profileData.profilePictureUrl} 
                            onImageChange={handleProfilePictureUpload} 
                            onImageRemove={() => setProfileData(prev => ({ ...prev, profilePictureUrl: '' }))}
                            isUploading={uploadingField === 'profilePicture'}
                        />

                        <div className="space-y-2 pt-4">
                            <Label>Galeriebilder (bis zu 3)</Label>
                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {profileData.galleryImageUrls.map((url, index) => (
                                    <ImageUploader 
                                        key={index}
                                        label={`Galeriebild ${index + 1}`}
                                        imageUrl={url}
                                        onImageChange={(file) => handleGalleryImageUpload(index, file)}
                                        onImageRemove={() => handleGalleryImageRemove(index)}
                                        isUploading={uploadingField === `gallery-${index}`}
                                    />
                                ))}
                            </div>
                        </div>
                        
                    </CardContent>
                     <CardFooter className="flex justify-end">
                        <Button onClick={() => handleSave('public-profile')} disabled={isSaving || !!uploadingField}>
                            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Änderungen zur Prüfung einreichen
                        </Button>
                    </CardFooter>
                    </Card>
                </TabsContent>
                <TabsContent value="services">
                    <Card>
                    <CardHeader>
                        <CardTitle>Dienstleistungen verwalten</CardTitle>
                        <CardDescription>Fügen Sie Ihre Dienstleistungen hinzu, bearbeiten oder entfernen Sie sie.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <ServiceManager salonId={user.uid} />
                    </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="hours">
                    <Card>
                    <CardHeader>
                        <CardTitle>Öffnungszeiten</CardTitle>
                        <CardDescription>Legen Sie Ihre wöchentlichen Öffnungszeiten fest.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            {Object.keys(openingHours).map((day) => (
                                <div key={day} className="space-y-2">
                                    <Label className="capitalize">{day}</Label>
                                    <Select 
                                        value={openingHours[day as keyof OpeningHours]}
                                        onValueChange={(value) => handleOpeningHoursChange(day as keyof OpeningHours, value)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {timeOptions.map(time => (
                                                <SelectItem key={time} value={time}>{time}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                     <CardFooter className="flex justify-end">
                        <Button onClick={() => handleSave('hours')} disabled={isSaving}>
                            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Änderungen speichern
                        </Button>
                    </CardFooter>
                    </Card>
                </TabsContent>
                <TabsContent value="subscription">
                    <Card>
                        <CardHeader>
                            <CardTitle>Abonnement & Badge-Status</CardTitle>
                            <CardDescription>Verwalten Sie Ihren Badge und profitieren Sie von mehr Vorteilen.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex justify-between items-center p-4 border rounded-lg bg-secondary/30">
                                <div>
                                    <p className="font-semibold">Ihr aktueller Status</p>
                                    <Badge variant="outline" className="mt-1">Standard Badge</Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">Aktiv seit: 2024-07-01</p>
                            </div>

                            <Card className="border-primary border-2 shadow-lg">
                                <CardHeader>
                                    <div className="flex items-center gap-3">
                                        <Star className="w-6 h-6 text-yellow-500" />
                                        <CardTitle>Upgrade zum Premium Badge</CardTitle>
                                    </div>
                                    <CardDescription>Heben Sie sich von der Konkurrenz ab und gewinnen Sie mehr Kunden.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-2">
                                            <Check className="w-5 h-5 text-primary" />
                                            <span>Höhere Sichtbarkeit mit "Empfohlen von StyFlex"-Label</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <Check className="w-5 h-5 text-primary" />
                                            <span>70% Provision auf alle Zusatzleistungen</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <Check className="w-5 h-5 text-primary" />
                                            <span>Exklusiver Zugang zu Marketing-Events und Kampagnen</span>
                                        </li>
                                    </ul>
                                </CardContent>
                                <CardFooter className="flex justify-between items-center">
                                    <p className="text-2xl font-bold">€49.99 <span className="text-sm font-normal text-muted-foreground">/ einmalig</span></p>
                                    <Button>Jetzt upgraden</Button>
                                </CardFooter>
                            </Card>
                        </CardContent>
                    </Card>
                </TabsContent>
            </div>
        </Tabs>
      </div>
    </div>
  );
}

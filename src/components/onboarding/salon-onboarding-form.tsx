'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/context/auth-context';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { addSalonService } from '@/lib/firebase/salon-service';
import { writeBatch, doc, collection } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { useRouter } from 'next/navigation';

const totalSteps = 4;

type SalonFormData = {
  salonName: string;
  address: string;
  phone: string;
  website: string;
  description: string;
  specialties: string;
  openingHours: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  },
  services: string;
};

export function SalonOnboardingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<SalonFormData>({
    salonName: '',
    address: '',
    phone: '',
    website: '',
    description: '',
    specialties: '',
    openingHours: {
        monday: '09:00 - 18:00',
        tuesday: '09:00 - 18:00',
        wednesday: '09:00 - 18:00',
        thursday: '09:00 - 18:00',
        friday: '09:00 - 18:00',
        saturday: '10:00 - 16:00',
        sunday: 'geschlossen',
    },
    services: '',
  });
  const { user, updateUserOnboarding } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleNextStep = async () => {
    if (!user) return;
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      setIsLoading(true);
      try {
        const { services, ...profileData } = formData;
        
        const batch = writeBatch(db);
        const userDocRef = doc(db, "users", user.uid);

        // Update main user doc
        batch.update(userDocRef, { ...profileData, onboardingCompleted: true });

        // Add services to subcollection
        if (services) {
            const serviceNames = services.split(',').map(s => s.trim()).filter(Boolean);
            for (const name of serviceNames) {
                const serviceDocRef = doc(collection(db, "users", user.uid, "services"));
                batch.set(serviceDocRef, {
                    name: name,
                    description: 'Standard-Service',
                    price: 30, // Default price
                    duration: 30, // Default duration
                });
            }
        }
        
        await batch.commit();
        await useAuth.getState().refreshUser(); // Refresh user data to get the new onboarding status

        toast({
          title: "Salon-Profil abgeschlossen!",
          description: "Willkommen an Bord. Ihr Dashboard ist jetzt bereit."
        });
        
        router.push('/dashboard');

      } catch (error: any) {
         toast({
            title: "Fehler",
            description: "Ihr Profil konnte nicht gespeichert werden: " + error.message,
            variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleOpeningHoursChange = (day: keyof SalonFormData['openingHours'], value: string) => {
    setFormData((prev) => ({
        ...prev,
        openingHours: {
            ...prev.openingHours,
            [day]: value,
        }
    }));
  };
  
  const salonOwnerName = user?.name || user?.email?.split('@')[0] || 'Besitzer';
  const capitalizedOwnerName = salonOwnerName.charAt(0).toUpperCase() + salonOwnerName.slice(1);

  const timeOptions = [
    'geschlossen', '08:00 - 17:00', '09:00 - 18:00', '10:00 - 19:00', '11:00 - 20:00',
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Willkommen, {capitalizedOwnerName}!</CardTitle>
        <CardDescription>Lassen Sie uns Ihr Salon-Profil einrichten. Schritt {step} von {totalSteps}</CardDescription>
        <Progress value={(step / totalSteps) * 100} className="mt-4" />
      </CardHeader>

      <CardContent>
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Grundlegende Salon-Informationen</h3>
            <div className="space-y-2">
              <Label htmlFor="salonName">Name des Salons</Label>
              <Input id="salonName" value={formData.salonName} onChange={handleInputChange} placeholder="z.B. Glamour Studio" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="address">Adresse</Label>
              <Input id="address" value={formData.address} onChange={handleInputChange} placeholder="Musterstraße 1, 40213 Düsseldorf" />
            </div>
             <div className="space-y-2">
              <Label htmlFor="phone">Telefonnummer</Label>
              <Input id="phone" type="tel" value={formData.phone} onChange={handleInputChange} placeholder="+49 211 1234567" />
            </div>
             <div className="space-y-2">
              <Label htmlFor="website">Webseite (optional)</Label>
              <Input id="website" type="url" value={formData.website} onChange={handleInputChange} placeholder="https://www.glamour-studio.de" />
            </div>
          </div>
        )}

        {step === 2 && (
            <div className="space-y-4">
                <h3 className="text-lg font-semibold">Beschreibung und Spezialgebiete</h3>
                <div className="space-y-2">
                    <Label htmlFor="description">Beschreiben Sie Ihren Salon</Label>
                    <Textarea 
                        id="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        placeholder="Erzählen Sie uns, was Ihren Salon besonders macht. z.B. Atmosphäre, Philosophie, Team..."
                        rows={5}
                    />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="specialties">Spezialgebiete (durch Komma getrennt)</Label>
                    <Input 
                        id="specialties"
                        value={formData.specialties}
                        onChange={handleInputChange}
                        placeholder="z.B. Balayage, Herrenhaarschnitte, Hochzeitsfrisuren"
                    />
                </div>
            </div>
        )}

        {step === 3 && (
            <div className="space-y-4">
                <h3 className="text-lg font-semibold">Öffnungszeiten</h3>
                <div className="grid grid-cols-2 gap-4">
                    {Object.keys(formData.openingHours).map((day) => (
                        <div key={day} className="space-y-2">
                            <Label className="capitalize">{day}</Label>
                            <Select 
                                value={formData.openingHours[day as keyof typeof formData.openingHours]} 
                                onValueChange={(value) => handleOpeningHoursChange(day as keyof typeof formData.openingHours, value)}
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
            </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Dienstleistungen</h3>
            <div className="space-y-2">
                <Label htmlFor="services">Welche Dienstleistungen bieten Sie an?</Label>
                <Textarea 
                    id="services"
                    value={formData.services}
                    onChange={handleInputChange}
                    placeholder="Listen Sie Ihre Hauptdienstleistungen auf, getrennt durch Kommas (z.B. Haarschnitt, Färben, Maniküre, Bartpflege...)"
                    rows={5}
                />
                <p className="text-xs text-muted-foreground">Diese Informationen helfen Kunden, Sie zu finden.</p>
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="justify-between">
        {step > 1 ? (
          <Button variant="outline" onClick={handlePrevStep}>
            Zurück
          </Button>
        ) : <div />}
        <Button onClick={handleNextStep} disabled={isLoading}>
          {isLoading ? 'Wird gespeichert...' : step === totalSteps ? 'Profil fertigstellen' : 'Weiter'}
        </Button>
      </CardFooter>
    </Card>
  );
}

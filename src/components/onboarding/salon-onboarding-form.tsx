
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

const totalSteps = 2;

type SalonFormData = {
  salonName: string;
  address: string;
  phone: string;
  services: string;
};

export function SalonOnboardingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<SalonFormData>({
    salonName: '',
    address: '',
    phone: '',
    services: '',
  });
  const { user, updateUserOnboarding } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleNextStep = async () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      setIsLoading(true);
      try {
        await updateUserOnboarding(formData);
        toast({
          title: "Salon-Profil abgeschlossen!",
          description: "Willkommen an Bord. Ihr Dashboard ist jetzt bereit."
        });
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
  
  const salonOwnerName = user?.email?.split('@')[0] || 'Besitzer';
  const capitalizedOwnerName = salonOwnerName.charAt(0).toUpperCase() + salonOwnerName.slice(1);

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
          </div>
        )}

        {step === 2 && (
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

'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { Check, Star, Gem, Leaf } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { useToast } from '@/hooks/use-toast';
import { Checkbox } from '../ui/checkbox';
import { useRouter } from 'next/navigation';

const totalSteps = 4;

type FormData = {
  name: string;
  city: string;
  visitFrequency: string;
  monthlyBudget: number[];
  mainGoal: string;
  greenSurcharge: boolean;
};

export function OnboardingForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    city: 'Düsseldorf',
    visitFrequency: '',
    monthlyBudget: [60],
    mainGoal: '',
    greenSurcharge: false,
  });
  const [recommendedPlan, setRecommendedPlan] = useState<'Basic' | 'Premium' | 'Pro' | null>(null);
  const { updateUserOnboarding } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleNextStep = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Recommendation Logic
      const { visitFrequency, monthlyBudget, mainGoal } = formData;
      const budget = monthlyBudget[0];
      
      if (budget > 80 || mainGoal === 'luxury' || visitFrequency === 'weekly') {
        setRecommendedPlan('Pro');
      } else if (budget > 40 || mainGoal === 'quality' || visitFrequency === 'bi-weekly') {
        setRecommendedPlan('Premium');
      } else {
        setRecommendedPlan('Basic');
      }
      setStep(step + 1);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };
  
  const handleFinishOnboarding = async (plan: string) => {
    setIsLoading(true);
    try {
        const dataToSave = {
            ...formData,
            monthlyBudget: formData.monthlyBudget[0],
            selectedPlan: plan,
        };
        await updateUserOnboarding(dataToSave);
        toast({
            title: "Profil abgeschlossen!",
            description: "Willkommen an Bord. Dein Dashboard ist jetzt bereit."
        });
        router.push('/dashboard');
    } catch(error: any) {
        toast({
            title: "Fehler",
            description: "Dein Profil konnte nicht gespeichert werden: " + error.message,
            variant: "destructive",
        })
    } finally {
        setIsLoading(false);
    }
  };

  const plans = {
    Basic: {
        icon: <Check className="w-8 h-8 text-primary" />,
        title: 'Basic Plan',
        price: '€19.99/Monat',
        features: ['1 Basisleistung pro Monat', '5% Rabatt auf Zusatzleistungen', 'Einfache Online-Buchung'],
        cta: 'Basic wählen'
    },
    Premium: {
        icon: <Star className="w-8 h-8 text-yellow-500" />,
        title: 'Premium Plan',
        price: '€39.99/Monat',
        features: ['2 Basisleistungen pro Monat', '10% Rabatt auf Zusatzleistungen', 'Bevorzugte Terminzeiten'],
        cta: 'Premium wählen'
    },
    Pro: {
        icon: <Gem className="w-8 h-8 text-purple-500" />,
        title: 'Pro Plan',
        price: '€59.99/Monat',
        features: ['3 Basisleistungen pro Monat', '20% Rabatt auf Zusatzleistungen', 'VIP-Service Zugang'],
        cta: 'Pro wählen'
    }
  };

  return (
    <Card>
      <CardHeader>
        {step <= totalSteps && (
          <>
            <CardTitle>Willkommen bei StyFlex!</CardTitle>
            <CardDescription>Lass uns den perfekten Plan für dich finden. Schritt {step} von {totalSteps}</CardDescription>
            <Progress value={(step / totalSteps) * 100} className="mt-4" />
          </>
        )}
      </CardHeader>

      <CardContent>
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Erzähl uns etwas über dich</h3>
            <div className="space-y-2">
              <Label htmlFor="name">Dein Name</Label>
              <Input id="name" value={formData.name} onChange={handleInputChange} placeholder="z.B. Alex" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">Deine Stadt</Label>
              <Input id="city" value={formData.city} onChange={handleInputChange} placeholder="z.B. Düsseldorf" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Deine Beauty-Gewohnheiten</h3>
            <div className="space-y-2">
                <Label>Wie oft gehst du normalerweise zum Friseur oder zur Kosmetik?</Label>
                 <RadioGroup value={formData.visitFrequency} onValueChange={(value) => setFormData(prev => ({...prev, visitFrequency: value}))} className="flex flex-col sm:flex-row gap-4 pt-2">
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="weekly" id="weekly" />
                        <Label htmlFor="weekly">Wöchentlich</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="bi-weekly" id="bi-weekly" />
                        <Label htmlFor="bi-weekly">Alle 2 Wochen</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="monthly" id="monthly" />
                        <Label htmlFor="monthly">Monatlich</Label>
                    </div>
                     <div className="flex items-center space-x-2">
                        <RadioGroupItem value="less-often" id="less-often" />
                        <Label htmlFor="less-often">Seltener</Label>
                    </div>
                </RadioGroup>
            </div>
          </div>
        )}
        
        {step === 3 && (
            <div className="space-y-6">
                <h3 className="text-lg font-semibold">Dein Budget und deine Ziele</h3>
                <div className="space-y-3">
                    <Label>Was gibst du monatlich ungefähr für Beauty-Dienstleistungen aus?</Label>
                    <Slider
                        value={formData.monthlyBudget}
                        onValueChange={(value) => setFormData(prev => ({...prev, monthlyBudget: value}))}
                        max={150}
                        step={5}
                    />
                    <p className="text-center text-lg font-bold text-primary">€{formData.monthlyBudget[0]}</p>
                </div>
            </div>
        )}

        {step === 4 && (
            <div className="space-y-4">
                <h3 className="text-lg font-semibold">Was ist dir am wichtigsten?</h3>
                 <div className="space-y-2">
                    <Label>Wähle dein Hauptziel</Label>
                     <RadioGroup value={formData.mainGoal} onValueChange={(value) => setFormData(prev => ({...prev, mainGoal: value}))} className="pt-2 space-y-2">
                        <div className="flex items-center space-x-2 p-4 border rounded-md">
                            <RadioGroupItem value="saving" id="saving" />
                            <Label htmlFor="saving" className="font-normal">Geld sparen und trotzdem tolle Looks bekommen.</Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-md">
                            <RadioGroupItem value="quality" id="quality" />
                            <Label htmlFor="quality" className="font-normal">Hohe Qualität und regelmäßige Pflege sind mir wichtig.</Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border rounded-md">
                            <RadioGroupItem value="luxury" id="luxury" />
                            <Label htmlFor="luxury" className="font-normal">Ich möchte das Beste vom Besten und exklusive VIP-Vorteile.</Label>
                        </div>
                    </RadioGroup>
                </div>
            </div>
        )}

        {step === 5 && recommendedPlan && (
            <div className="text-center">
                <CardTitle>Danke, {formData.name}!</CardTitle>
                <CardDescription className="mb-6">Basierend auf deinen Angaben empfehlen wir dir:</CardDescription>
                
                <div className="border-2 border-primary rounded-lg p-6 max-w-sm mx-auto bg-secondary/30">
                    {plans[recommendedPlan].icon}
                    <h3 className="text-2xl font-bold mt-2">{plans[recommendedPlan].title}</h3>
                    <p className="text-3xl font-bold text-primary my-3">{plans[recommendedPlan].price}</p>
                    <ul className="space-y-2 text-muted-foreground text-left mb-6">
                        {plans[recommendedPlan].features.map(feature => (
                            <li key={feature} className="flex items-center">
                                <Check className="w-4 h-4 mr-2 text-primary" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                     <div className="flex items-center space-x-2 p-3 border rounded-md bg-background mb-6">
                        <Checkbox id="greenSurcharge" checked={formData.greenSurcharge} onCheckedChange={(checked) => setFormData(prev => ({ ...prev, greenSurcharge: !!checked }))} />
                        <Label htmlFor="greenSurcharge" className="text-sm font-normal text-left flex-1">
                             <div className="flex items-center gap-2">
                                <Leaf className="w-4 h-4 text-green-600" />
                                <span><b>Green-Zuschlag:</b> Für +2€/Monat CO₂ kompensieren.</span>
                             </div>
                        </Label>
                     </div>
                     <Button size="lg" className="w-full" onClick={() => handleFinishOnboarding(recommendedPlan)} disabled={isLoading}>
                        {isLoading ? 'Wird gespeichert...' : plans[recommendedPlan].cta}
                    </Button>
                </div>
            </div>
        )}
      </CardContent>

      <CardFooter className="justify-between">
        {step > 1 && step <= totalSteps && (
          <Button variant="outline" onClick={handlePrevStep}>
            Zurück
          </Button>
        )}
        {step < totalSteps && (
          <Button onClick={handleNextStep}>
            Weiter
          </Button>
        )}
         {step === totalSteps && (
            <Button onClick={handleNextStep}>
                Empfehlung erhalten
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}

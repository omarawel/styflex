
'use client';

import { useLanguage } from "@/context/language-context";
import { CheckIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Benefit {
    title: string;
    text: string;
}

export default function ForBarbersPage() {
    const { t } = useLanguage();
    // Salon benefits are applicable to barbershops as well
    const barberBenefits: Benefit[] = t('salonBenefitsList');

    return (
        <div className="py-8 bg-gray-50 dark:bg-gray-900/50 min-h-screen">
            <div className="container mx-auto max-w-6xl px-4 md:px-8">
                <Card className="bg-card rounded-2xl shadow-md p-4 md:p-8 border-2 border-primary/20">
                    <CardHeader className="text-center">
                         <CardTitle className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Vorteile für Barbershops
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-6">
                            {barberBenefits.map((benefit) => (
                                <li key={benefit.title} className="flex items-start">
                                    <CheckIcon className="w-8 h-8 text-primary mr-4 mt-1 flex-shrink-0" />
                                    <div>
                                        <strong className="font-semibold text-lg text-card-foreground">{benefit.title}</strong>
                                        <p className="text-card-foreground/80 mt-1">{benefit.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

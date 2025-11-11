
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { DollarSign, Tag, TrendingUp, MapPin, Clock, Scissors, Palette, Gem, SprayCan, Hand, UserCheck, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const InfoListItem = ({ icon, title, children }: { icon: ReactNode, title: string, children: ReactNode }) => (
    <li className="flex items-start">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mr-4 mt-1">
            {icon}
        </div>
        <div>
            <strong className="font-semibold text-card-foreground">{title}</strong>
            <p className="text-card-foreground/80">{children}</p>
        </div>
    </li>
);

export default function DamenfrisurenPage() {
    const { t } = useLanguage();
    
    const priceRanges = t('womensHaircutPrices');
    const influencingFactors = [
        { icon: <SprayCan className="w-5 h-5 text-primary" />, name: t('factorHairLength'), description: t('factorHairLengthDesc') },
        { icon: <Clock className="w-5 h-5 text-primary" />, name: t('factorComplexity'), description: t('factorComplexityDesc') },
        { icon: <Gem className="w-5 h-5 text-primary" />, name: t('factorProductQuality'), description: t('factorProductQualityDesc') },
        { icon: <MapPin className="w-5 h-5 text-primary" />, name: t('factorLocation'), description: t('factorLocationDesc') },
        { icon: <UserCheck className="w-5 h-5 text-primary" />, name: t('factorStylistExperience'), description: t('factorStylistExperienceDesc') },
    ];

    return (
        <div className="p-4 md:p-8 bg-gray-50 dark:bg-gray-900/50 min-h-screen">
            <div className="w-full">
                <Card className="bg-card rounded-2xl shadow-md p-4 md:p-8 border-2 border-primary/20">
                    <CardHeader className="text-center">
                        <CardTitle className="text-2xl md:text-4xl font-bold text-foreground mb-4">
                            {t('womensHaircutTitle')}
                        </CardTitle>
                        <CardDescription>
                            {t('womensHaircutSubtitle')}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-6">
                        <div className="space-y-6">
                             <h3 className="text-xl font-bold text-foreground border-b pb-2 flex items-center gap-2">
                                <DollarSign className="w-5 h-5" />
                                {t('priceRangesTitle')}
                            </h3>
                            <ul className="space-y-4">
                                {priceRanges.map((item: { name: string, price: string }) => (
                                    <li key={item.name} className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-secondary/50 p-3 rounded-lg">
                                        <span className="text-card-foreground/90">{item.name}</span>
                                        <span className="font-bold text-muted-foreground whitespace-nowrap mt-1 sm:mt-0">{item.price}</span>
                                    </li>
                                ))}
                            </ul>
                            <h3 className="text-xl font-bold text-foreground border-b pb-2 flex items-center gap-2 mt-8">
                                <TrendingUp className="w-5 h-5" />
                                {t('influencingFactorsTitle')}
                            </h3>
                            <ul className="space-y-6">
                                {influencingFactors.map((factor) => (
                                    <InfoListItem key={factor.name} icon={factor.icon} title={factor.name}>
                                        {factor.description}
                                    </InfoListItem>
                                ))}
                            </ul>
                        </div>
                         <div className="space-y-6 bg-primary/5 p-6 rounded-lg border border-primary/20">
                             <h3 className="text-xl font-bold text-primary border-b border-primary/20 pb-2 flex items-center gap-2">
                                <Sparkles className="w-5 h-5" />
                                {t('styflexAdvantageTitle')}
                            </h3>
                            <p className="text-muted-foreground">
                                {t('womensStyflexAdvantageText')}
                            </p>
                             <Card className="bg-background">
                                <CardContent className="p-4">
                                    <p className="text-sm text-muted-foreground">z.B. Basisleistung "Waschen, Schneiden, Föhnen"</p>
                                    <p className="text-3xl font-bold text-primary">~€17.99</p>
                                    <p className="text-xs text-muted-foreground">{t('withStyflexBasicYearly')}</p>
                                </CardContent>
                            </Card>
                            <p className="text-muted-foreground">
                                {t('womensStyflexAdvantageConclusion')}
                            </p>
                            <Button asChild size="lg" className="w-full">
                                <Link href="/#abos">{t('viewSubscriptions')}</Link>
                            </Button>
                        </div>
                    </CardContent>
                    <div className="text-center mt-8 p-4 bg-muted/50 rounded-lg">
                        <p className="text-muted-foreground">{t('pricingDisclaimer')}</p>
                    </div>
                </Card>
            </div>
        </div>
    );
}

    
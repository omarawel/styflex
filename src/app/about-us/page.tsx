
'use client';

import { useLanguage } from "@/context/language-context";
import { Target, Gem, Sparkles, Goal } from "lucide-react";
import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const InfoCard = ({ icon, title, text }: { icon: ReactNode, title: string, text: string }) => (
    <Card className="h-full">
        <CardHeader className="flex flex-row items-center gap-4">
            <div className="flex-shrink-0">
                <div className="p-3 bg-primary/10 rounded-full inline-block">
                    {icon}
                </div>
            </div>
            <CardTitle className="text-xl md:text-2xl font-bold font-headline">{title}</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground text-base md:text-lg">{text}</p>
        </CardContent>
    </Card>
);


export default function AboutUsPage() {
    const { t } = useLanguage();

    const sections = [
        {
            icon: <Goal className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
            titleKey: 'ourMissionTitle',
            textKey: 'ourMissionText'
        },
        {
            icon: <Gem className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
            titleKey: 'whatMakesUsUniqueTitle',
            textKey: 'whatMakesUsUniqueText'
        },
        {
            icon: <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
            titleKey: 'ourInnovationTitle',
            textKey: 'ourInnovationText'
        },
        {
            icon: <Target className="w-8 h-8 md:w-10 md:h-10 text-primary" />,
            titleKey: 'howWeChangeTheIndustryTitle',
            textKey: 'howWeChangeTheIndustryText'
        }
    ];

    return (
        <div className="p-4 md:p-8">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold font-headline">{t('aboutUsTitle')}</h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {sections.map((section) => (
                        <InfoCard
                            key={section.titleKey}
                            icon={section.icon}
                            title={t(section.titleKey)}
                            text={t(section.textKey)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

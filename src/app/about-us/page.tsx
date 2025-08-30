
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";
import { Target, Gem, Sparkles, Goal } from "lucide-react";

const InfoCard = ({ icon, title, text }: { icon: React.ReactNode, title: string, text: string }) => (
    <Card className="transform hover:-translate-y-2 transition-transform duration-300">
        <CardHeader className="flex-row items-center gap-4">
            <div className="text-primary bg-primary/10 p-3 rounded-lg">
                {icon}
            </div>
            <div>
                <CardTitle>{title}</CardTitle>
            </div>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground">{text}</p>
        </CardContent>
    </Card>
);


export default function AboutUsPage() {
    const { t } = useLanguage();

    const sections = [
        {
            icon: <Goal className="w-6 h-6" />,
            titleKey: 'ourMissionTitle',
            textKey: 'ourMissionText'
        },
        {
            icon: <Gem className="w-6 h-6" />,
            titleKey: 'whatMakesUsUniqueTitle',
            textKey: 'whatMakesUsUniqueText'
        },
        {
            icon: <Sparkles className="w-6 h-6" />,
            titleKey: 'ourInnovationTitle',
            textKey: 'ourInnovationText'
        },
        {
            icon: <Target className="w-6 h-6" />,
            titleKey: 'howWeChangeTheIndustryTitle',
            textKey: 'howWeChangeTheIndustryText'
        }
    ];

    return (
        <div className="p-4 md:p-8">
            <div className="container mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold font-headline">{t('aboutUsTitle')}</h1>
                </div>

                <div className="flex flex-col gap-8 md:grid md:grid-cols-2">
                    {sections.map(section => (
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

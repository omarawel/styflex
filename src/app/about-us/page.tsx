
'use client';

import { useLanguage } from "@/context/language-context";
import { Target, Gem, Sparkles, Goal } from "lucide-react";
import type { ReactNode } from "react";

const InfoSection = ({ icon, title, text, reverse = false }: { icon: ReactNode, title: string, text: string, reverse?: boolean }) => (
    <div className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 py-12 ${reverse ? 'md:flex-row-reverse' : ''}`}>
        <div className="flex-shrink-0 text-center">
            <div className="p-6 bg-primary/10 rounded-full inline-block">
                {icon}
            </div>
        </div>
        <div className="flex-1">
            <h2 className="text-2xl md:text-3xl font-bold font-headline mb-4">{title}</h2>
            <p className="text-muted-foreground text-lg">{text}</p>
        </div>
    </div>
);


export default function AboutUsPage() {
    const { t } = useLanguage();

    const sections = [
        {
            icon: <Goal className="w-12 h-12 text-primary" />,
            titleKey: 'ourMissionTitle',
            textKey: 'ourMissionText'
        },
        {
            icon: <Gem className="w-12 h-12 text-primary" />,
            titleKey: 'whatMakesUsUniqueTitle',
            textKey: 'whatMakesUsUniqueText'
        },
        {
            icon: <Sparkles className="w-12 h-12 text-primary" />,
            titleKey: 'ourInnovationTitle',
            textKey: 'ourInnovationText'
        },
        {
            icon: <Target className="w-12 h-12 text-primary" />,
            titleKey: 'howWeChangeTheIndustryTitle',
            textKey: 'howWeChangeTheIndustryText'
        }
    ];

    return (
        <div className="p-4 md:p-8">
            <div className="container mx-auto max-w-4xl">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold font-headline">{t('aboutUsTitle')}</h1>
                </div>

                <div className="divide-y divide-border">
                    {sections.map((section, index) => (
                        <InfoSection
                            key={section.titleKey}
                            icon={section.icon}
                            title={t(section.titleKey)}
                            text={t(section.textKey)}
                            reverse={index % 2 !== 0}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}


'use client';

import { useLanguage } from "@/context/language-context";
import { CheckIcon } from "lucide-react";

interface Benefit {
    title: string;
    text: string;
}

export function BenefitsSection() {
  const { t } = useLanguage();

  const customerBenefits: Benefit[] = t('customerBenefitsList');
  const salonBenefits: Benefit[] = t('salonBenefitsList');

  return (
    <section id="benefits" className="py-16 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          {t('benefitsTitle')}
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          {t('benefitsSubtitle')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-card rounded-2xl shadow-md p-8 border-2 border-primary/20">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              {t('forEndCustomers')}
            </h3>
            <ul className="space-y-4">
              {customerBenefits.map((benefit) => (
                <li key={benefit.title} className="flex items-start">
                  <CheckIcon className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <strong className="font-semibold text-card-foreground">{benefit.title}</strong>
                    <p className="text-card-foreground/80">{benefit.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-card rounded-2xl shadow-md p-8 border-2 border-primary/20">
            <h3 className="text-2xl font-bold text-foreground mb-4">{t('forSalons')}</h3>
            <ul className="space-y-4">
              {salonBenefits.map((benefit) => (
                <li key={benefit.title} className="flex items-start">
                  <CheckIcon className="w-6 h-6 text-primary mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <strong className="font-semibold text-card-foreground">{benefit.title}</strong>
                    <p className="text-card-foreground/80">{benefit.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

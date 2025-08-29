
'use client';

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";

export function NfcCardsSection() {
  const { t } = useLanguage();
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          {t('nfcTitle')}
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          {t('nfcSubtitle')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-card rounded-2xl shadow-md p-8 text-center border-2 border-primary/20">
            <h3 className="text-2xl font-bold text-foreground mb-4">{t('standardCard')}</h3>
            <p className="text-lg text-muted-foreground mb-4">{t('standardCardText')}</p>
            <p className="text-3xl font-bold text-primary mb-6">€14.99</p>
            <Button className="w-full text-lg">{t('orderStandard')}</Button>
          </div>
          <div className="bg-card rounded-2xl shadow-md p-8 text-center border-2 border-primary">
            <h3 className="text-2xl font-bold text-foreground mb-4">{t('premiumCard')}</h3>
            <p className="text-lg text-muted-foreground mb-4">{t('premiumCardText')}</p>
            <p className="text-3xl font-bold text-primary mb-6">€29.99</p>
            <Button className="w-full text-lg">{t('orderPremium')}</Button>
          </div>
          <div className="bg-card rounded-2xl shadow-md p-8 text-center border-2 border-primary/20">
            <h3 className="text-2xl font-bold text-foreground mb-4">{t('proCard')}</h3>
            <p className="text-lg text-muted-foreground mb-4">{t('proCardText')}</p>
            <p className="text-3xl font-bold text-primary mb-6">€39.99</p>
            <Button className="w-full text-lg">{t('orderPro')}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

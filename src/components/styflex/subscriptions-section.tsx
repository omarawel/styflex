
'use client';

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";

export function SubscriptionsSection() {
  const { t } = useLanguage();
  return (
    <section id="abos" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          {t('subscriptionsTitle')}
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          {t('subscriptionsSubtitle')}
        </p>
        <div className="overflow-x-auto bg-card rounded-lg shadow-md">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-accent">
                <th className="p-4 text-accent-foreground font-bold">{t('features')}</th>
                <th className="p-4 text-accent-foreground font-bold text-center">{t('basic')}</th>
                <th className="p-4 text-accent-foreground font-bold text-center">{t('premium')}</th>
                <th className="p-4 text-accent-foreground font-bold text-center">{t('pro')}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">{t('priceMonthly')}</td>
                <td className="p-4 text-muted-foreground text-center">€21.99</td>
                <td className="p-4 text-muted-foreground text-center">€39.99</td>
                <td className="p-4 text-muted-foreground text-center">€59.99</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">{t('priceYearly')}</td>
                <td className="p-4 text-muted-foreground text-center">€237.49</td>
                <td className="p-4 text-muted-foreground text-center">€431.89</td>
                <td className="p-4 text-muted-foreground text-center">€647.89</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">{t('basicServicesPerMonth')}</td>
                <td className="p-4 text-muted-foreground text-center">1</td>
                <td className="p-4 text-muted-foreground text-center">2</td>
                <td className="p-4 text-muted-foreground text-center">3</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">{t('discountOnAdditionalServices')}</td>
                <td className="p-4 text-muted-foreground text-center">5%</td>
                <td className="p-4 text-muted-foreground text-center">10%</td>
                <td className="p-4 text-muted-foreground text-center">20%</td>
              </tr>
              <tr>
                <td className="p-4"></td>
                <td className="p-4"><Button className="w-full">{t('chooseBasic')}</Button></td>
                <td className="p-4"><Button className="w-full">{t('choosePremium')}</Button></td>
                <td className="p-4"><Button className="w-full">{t('choosePro')}</Button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

    
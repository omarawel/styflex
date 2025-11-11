
'use client';

import { useLanguage } from "@/context/language-context";

export function ComparisonSection() {
  const { t } = useLanguage();
  return (
    <section className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          {t('comparisonTitle')}
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          {t('comparisonSubtitle')}
        </p>
        <div className="overflow-x-auto bg-card rounded-lg shadow-md">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-accent">
                <th className="p-4 text-accent-foreground font-bold">{t('features')}</th>
                <th className="p-4 text-accent-foreground font-bold">{t('styflexBasicYearly')}</th>
                <th className="p-4 text-accent-foreground font-bold">{t('styflexPremiumYearly')}</th>
                <th className="p-4 text-accent-foreground font-bold">{t('styflexProYearly')}</th>
                <th className="p-4 text-accent-foreground font-bold">{t('traditionalHairdresserVisits')}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">{t('costPerYear')}</td>
                <td className="p-4 text-muted-foreground">€237.49 (~€19.79/{t('month')})</td>
                <td className="p-4 text-muted-foreground">€431.89 (~€35.99/{t('month')})</td>
                <td className="p-4 text-muted-foreground">€647.89 (~€53.99/{t('month')})</td>
                <td className="p-4 text-muted-foreground">€360–€480</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">{t('numberOfBasicServices')}</td>
                <td className="p-4 text-muted-foreground">12 (1/{t('month')})</td>
                <td className="p-4 text-muted-foreground">24 (2/{t('month')})</td>
                <td className="p-4 text-muted-foreground">36 (3/{t('month')})</td>
                <td className="p-4 text-muted-foreground">12 ({t('if1VisitPerMonth')})</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">{t('costPerBasicService')}</td>
                <td className="p-4 text-muted-foreground">~€19.79</td>
                <td className="p-4 text-muted-foreground">~€17.99</td>
                <td className="p-4 text-muted-foreground">~€17.99</td>
                <td className="p-4 text-muted-foreground">€30–€40</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">{t('discountOnAdditionalServices')}</td>
                <td className="p-4 text-muted-foreground">5%</td>
                <td className="p-4 text-muted-foreground">10%</td>
                <td className="p-4 text-muted-foreground">20%</td>
                <td className="p-4 text-muted-foreground">{t('none')}</td>
              </tr>
              <tr className="border-b">
                <td className="p-4 text-card-foreground/90 font-medium">{t('loyaltyProgram')}</td>
                <td className="p-4 text-muted-foreground">{t('yes')}</td>
                <td className="p-4 text-muted-foreground">{t('yes')}</td>
                <td className="p-4 text-muted-foreground">{t('yes')}</td>
                <td className="p-4 text-muted-foreground">{t('rarely')}</td>
              </tr>
              <tr>
                <td className="p-4 text-card-foreground/90 font-medium">{t('additionalBenefits')}</td>
                <td className="p-4 text-muted-foreground">{t('basicBenefits')}</td>
                <td className="p-4 text-muted-foreground">{t('premiumBenefits')}</td>
                <td className="p-4 text-muted-foreground">{t('proBenefits')}</td>
                <td className="p-4 text-muted-foreground">{t('none')}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

    
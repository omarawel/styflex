
'use client';

import { useLanguage } from "@/context/language-context";

export function ManagementSection() {
  const { t } = useLanguage();
  return (
    <section className="py-16 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          {t('managementTitle')}
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          {t('managementSubtitle')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-card rounded-2xl shadow-md p-6 border-2 border-primary/20">
            <h3 className="text-xl font-bold text-foreground mb-2">{t('bookings')}</h3>
            <p className="text-muted-foreground">{t('bookingsText')}</p>
          </div>
          <div className="bg-card rounded-2xl shadow-md p-6 border-2 border-primary/20">
            <h3 className="text-xl font-bold text-foreground mb-2">{t('customers')}</h3>
            <p className="text-muted-foreground">{t('customersText')}</p>
          </div>
          <div className="bg-card rounded-2xl shadow-md p-6 border-2 border-primary/20">
            <h3 className="text-xl font-bold text-foreground mb-2">{t('revenue')}</h3>
            <p className="text-muted-foreground">{t('revenueText')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

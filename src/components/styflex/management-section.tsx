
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
      </div>
    </section>
  );
}

      
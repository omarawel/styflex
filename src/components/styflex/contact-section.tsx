'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/context/language-context";
import { Github, Twitter, Mail } from "lucide-react";

export function ContactSection() {
  const { t } = useLanguage();
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 text-foreground">
          {t('contactUs')}
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          {t('contactSubtitle')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-4">{t('contactDetails')}</h3>
            <p className="text-muted-foreground mb-2"><strong>{t('email')}:</strong> support@styflex.de</p>
            <p className="text-muted-foreground mb-2"><strong>{t('phone')}:</strong> +49 211 12345678</p>
            <p className="text-muted-foreground mb-2"><strong>{t('address')}:</strong> Musterstraße 1, 40213 Düsseldorf, Deutschland</p>
            <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">{t('followUs')}</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-4">{t('sendMessage')}</h3>
            <form className="space-y-4">
              <Input type="text" placeholder={t('name')} />
              <Input type="email" placeholder={t('email')} />
              <Textarea placeholder={t('message')} rows={5} />
              <Button type="submit" className="w-full text-lg">
                {t('send')}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

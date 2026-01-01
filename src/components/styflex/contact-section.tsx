
'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/context/language-context";
import { Mail } from "lucide-react";
import React, { useState } from "react";
import { saveContactMessage } from "@/lib/firebase/contact-service";
import { useToast } from "@/hooks/use-toast";

export function ContactSection() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await saveContactMessage(formData);
      toast({
        title: "Nachricht gesendet!",
        description: "Vielen Dank für Ihre Kontaktaufnahme. Wir werden uns bald bei Ihnen melden.",
      });
      setFormData({ name: '', email: '', message: '' }); // Reset form
    } catch (error) {
      toast({
        title: "Fehler",
        description: "Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.",
        variant: "destructive",
      });
      console.error("Failed to send contact message:", error);
    } finally {
      setIsLoading(false);
    }
  };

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
            <p className="text-muted-foreground mb-2"><strong>{t('email')}:</strong> info@majesty-developers.com</p>
            <p className="text-muted-foreground mb-2"><strong>{t('phone')}:</strong> +49 1590 6467215</p>
            <p className="text-muted-foreground mb-2"><strong>{t('address')}:</strong> Irenenstraße 66, 40468 Düsseldorf, Deutschland</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-4">{t('sendMessage')}</h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <Input name="name" type="text" placeholder={t('name')} value={formData.name} onChange={handleInputChange} required />
              <Input name="email" type="email" placeholder={t('email')} value={formData.email} onChange={handleInputChange} required />
              <Textarea name="message" placeholder={t('message')} rows={5} value={formData.message} onChange={handleInputChange} required />
              <Button type="submit" className="w-full text-lg" disabled={isLoading}>
                {isLoading ? 'Wird gesendet...' : t('send')}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

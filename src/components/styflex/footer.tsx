'use client';

import Link from "next/link";
import { Twitter, Facebook, Instagram, Youtube, ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useEffect, useState } from "react";
import { getSettings, type SocialLinks } from "@/lib/firebase/settings-service";
import { Separator } from "../ui/separator";

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.01-1.58-.01-3.18-.01-4.75-.25 0-.51 0-.78 0s-.52 0-.78 0v14.96c-1.56 0-3.11-.01-4.67 0v-4.67c.94-.01 1.88-.01 2.82 0V4.44c-1.39.73-2.54 1.86-3.32 3.16-1.04 1.73-1.46 3.7-1.3 5.75-.02-1.03.37-2.09 1.13-2.88.69-.73 1.63-1.16 2.62-1.25v4.65c-1.44.02-2.88.02-4.32.02V9.58c1.23-.01 2.45-.02 3.68-.02.04-1.12.56-2.22 1.39-3.03.83-.82 1.94-1.28 3.07-1.4v-4.1c-1.89.13-3.75.87-5.18 2.05-1.44 1.18-2.41 2.8-2.73 4.65C2.19 14.1.95 21.25 5.56 23.36c4.61 2.11 10.27-.63 12.01-5.18.25-1.08.3-2.2.3-3.33V.02h-5.22Z"/>
    </svg>
);

export function Footer() {
  const { t } = useLanguage();
  const [socialLinks, setSocialLinks] = useState<SocialLinks | null>(null);

  useEffect(() => {
    async function fetchLinks() {
      const settings = await getSettings();
      if (settings?.socialLinks) {
        setSocialLinks(settings.socialLinks);
      }
    }
    fetchLinks();
  }, []);

  const socialIcons = [
    { key: 'facebook', href: socialLinks?.facebook, icon: <Facebook className="w-5 h-5" /> },
    { key: 'instagram', href: socialLinks?.instagram, icon: <Instagram className="w-5 h-5" /> },
    { key: 'x', href: socialLinks?.x, icon: <Twitter className="w-5 h-5" /> },
    { key: 'tiktok', href: socialLinks?.tiktok, icon: <TikTokIcon className="w-5 h-5" /> },
    { key: 'youtube', href: socialLinks?.youtube, icon: <Youtube className="w-5 h-5" /> },
  ];

  return (
    <footer className="bg-secondary/30 pt-24 pb-12 border-t border-border/50 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] -z-10"></div>
      
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand & Mission */}
          <div className="space-y-8">
            <div className="space-y-4">
                <h2 className="text-4xl font-black font-headline tracking-tighter text-primary">StyFlex</h2>
                <p className="text-muted-foreground leading-relaxed text-base font-medium">
                Wir revolutionieren die Beauty-Branche mit dem ersten flexiblen Abo-Modell. Qualität, Planbarkeit und Nachhaltigkeit vereint in einer intuitiven App.
                </p>
            </div>
            <div className="flex gap-3">
              {socialIcons.map(social => social.href && (
                <a 
                  key={social.key} 
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-11 h-11 rounded-2xl bg-background border border-border/50 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary hover:scale-110 transition-all duration-300 shadow-sm"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-foreground/50">Plattform</h3>
            <ul className="space-y-5">
              {[
                { label: 'Über Uns', href: '/about-us' },
                { label: 'Herrenhaarschnitte', href: '/herrenhaarschnitte' },
                { label: 'Damenfrisuren', href: '/damenfrisuren' },
                { label: 'Premium Salons', href: '/featured-salons' },
                { label: 'VIP Stylisten', href: '/vip-stylists' }
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary flex items-center gap-2 group transition-colors font-medium">
                    {link.label}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Links */}
          <div className="space-y-8">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-foreground/50">Für Partner</h3>
            <ul className="space-y-5">
              {[
                { label: 'Für Salons', href: '/for-salons' },
                { label: 'Für Barbershops', href: '/for-barbers' },
                { label: 'Business Login', href: '/auth' },
                { label: 'Partner Support', href: '/#contact' }
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary flex items-center gap-2 group transition-colors font-medium">
                    {link.label}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-foreground/50">Kontakt</h3>
            <ul className="space-y-6">
              <li className="flex items-center gap-4 text-muted-foreground group cursor-pointer">
                <div className="w-10 h-10 rounded-2xl bg-background border border-border/50 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/20 transition-all">
                  <Mail className="w-4 h-4 group-hover:text-primary" />
                </div>
                <span className="text-sm font-semibold group-hover:text-primary transition-colors">info@styflex.de</span>
              </li>
              <li className="flex items-center gap-4 text-muted-foreground group cursor-pointer">
                <div className="w-10 h-10 rounded-2xl bg-background border border-border/50 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/20 transition-all">
                  <Phone className="w-4 h-4 group-hover:text-primary" />
                </div>
                <span className="text-sm font-semibold group-hover:text-primary transition-colors">+49 211 6467215</span>
              </li>
              <li className="flex items-center gap-4 text-muted-foreground group cursor-pointer">
                <div className="w-10 h-10 rounded-2xl bg-background border border-border/50 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/20 transition-all">
                  <MapPin className="w-4 h-4 group-hover:text-primary" />
                </div>
                <span className="text-sm font-semibold group-hover:text-primary transition-colors">Düsseldorf, Deutschland</span>
              </li>
            </ul>
          </div>

        </div>

        <Separator className="mb-12 opacity-50" />

        <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
          <div className="flex flex-wrap justify-center lg:justify-start gap-x-10 gap-y-3">
            <Link href="/impressum" className="text-xs font-bold text-muted-foreground hover:text-primary uppercase tracking-widest transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="text-xs font-bold text-muted-foreground hover:text-primary uppercase tracking-widest transition-colors">Datenschutz</Link>
            <Link href="/agb" className="text-xs font-bold text-muted-foreground hover:text-primary uppercase tracking-widest transition-colors">AGB</Link>
            <Link href="/widerruf" className="text-xs font-bold text-muted-foreground hover:text-primary uppercase tracking-widest transition-colors">Widerruf</Link>
          </div>
          
          <div className="text-center lg:text-right">
            <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">
              &copy; {new Date().getFullYear()} StyFlex Network.
            </p>
            <p className="text-[10px] text-muted-foreground/40 mt-1.5 uppercase tracking-[0.3em] font-black">
              By Majesty Developers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

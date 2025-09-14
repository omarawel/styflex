
'use client';

import Link from "next/link";
import { Github, Twitter, Facebook, Instagram, Youtube } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useEffect, useState } from "react";
import { getSettings, type SocialLinks } from "@/lib/firebase/settings-service";

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.01-1.58-.01-3.18-.01-4.75-.25 0-.51 0-.78 0s-.52 0-.78 0v14.96c-1.56 0-3.11-.01-4.67 0v-4.67c.94-.01 1.88-.01 2.82 0V4.44c-1.39.73-2.54 1.86-3.32 3.16-1.04 1.73-1.46 3.7-1.3 5.75-.02-1.03.37-2.09 1.13-2.88.69-.73 1.63-1.16 2.62-1.25v4.65c-1.44.02-2.88.02-4.32.02V9.58c1.23-.01 2.45-.02 3.68-.02.04-1.12.56-2.22 1.39-3.03.83-.82 1.94-1.28 3.07-1.4v-4.1c-1.89.13-3.75.87-5.18 2.05-1.44 1.18-2.41 2.8-2.73 4.65C2.19 14.1.95 21.25 5.56 23.36c4.61 2.11 10.27-.63 12.01-5.18.25-1.08.3-2.2.3-3.33V.02h-5.22Z"/>
    </svg>
);

export function Footer() {
  const { t } = useLanguage();
  const [socialLinks, setSocialLinks] = useState<SocialLinks | null>(null);

  const footerLinks = [
    { href: "/about-us", label: t('aboutUs') },
    { href: "#", label: t('careers') },
    { href: "#", label: t('blog') },
    { href: "#", label: t('privacy') },
    { href: "#", label: t('terms') },
    { href: "#", label: t('imprint') },
  ];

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
    { key: 'facebook', href: socialLinks?.facebook, icon: <Facebook className="w-6 h-6" /> },
    { key: 'instagram', href: socialLinks?.instagram, icon: <Instagram className="w-6 h-6" /> },
    { key: 'x', href: socialLinks?.x, icon: <Twitter className="w-6 h-6" /> },
    { key: 'tiktok', href: socialLinks?.tiktok, icon: <TikTokIcon className="w-6 h-6" /> },
    { key: 'youtube', href: socialLinks?.youtube, icon: <Youtube className="w-6 h-6" /> },
    { key: 'github', href: socialLinks?.github, icon: <Github className="w-6 h-6" /> },
  ];

  return (
    <footer className="bg-background text-foreground py-12 border-t">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-2 font-headline">StyFlex</h2>
        <p className="text-muted-foreground mb-8">
          {t('footerSlogan')}
        </p>

        <nav className="flex justify-center flex-wrap gap-x-6 gap-y-2 mb-8">
          {footerLinks.map(link => (
            <Link key={link.label} href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-border w-1/4 mx-auto my-8"></div>
        
        <div className="flex justify-center space-x-6 mb-8">
          {socialIcons.map(social => social.href && (
            <a key={social.key} href={social.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              {social.icon}
            </a>
          ))}
        </div>

        <div className="text-center text-muted-foreground/80 text-sm">
            <p>&copy; {new Date().getFullYear()} StyFlex. Alle Rechte vorbehalten.</p>
            <p className="mt-1">
                Powered by <a href="https://www.majesty-developers.com/en" target="_blank" rel="noopener noreferrer" className="hover:text-primary underline underline-offset-2">Majesty</a>
            </p>
        </div>
      </div>
    </footer>
  );
}

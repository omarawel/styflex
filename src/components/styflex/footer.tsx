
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

  useEffect(() => {
    async function fetchLinks() {
      const settings = await getSettings();
      if (settings?.socialLinks) {
        setSocialLinks(settings.socialLinks);
      }
    }
    fetchLinks();
  }, []);

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-4 font-headline">StyFlex</h2>
            <p className="text-gray-400">
              {t('footerSlogan')}
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">{t('company')}</h3>
            <ul className="space-y-2">
              <li><Link href="/about-us" className="text-gray-400 hover:text-white">{t('aboutUs')}</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-white">{t('careers')}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">{t('blog')}</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">{t('legal')}</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white">{t('privacy')}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">{t('terms')}</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">{t('imprint')}</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">{t('followUs')}</h3>
            <div className="flex space-x-4">
              {socialLinks?.facebook && (
                <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                  <Facebook className="w-6 h-6" />
                </a>
              )}
               {socialLinks?.instagram && (
                <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                  <Instagram className="w-6 h-6" />
                </a>
              )}
              {socialLinks?.x && (
                <a href={socialLinks.x} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                  <Twitter className="w-6 h-6" />
                </a>
              )}
              {socialLinks?.tiktok && (
                <a href={socialLinks.tiktok} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                  <TikTokIcon className="w-6 h-6" />
                </a>
              )}
               {socialLinks?.youtube && (
                <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                  <Youtube className="w-6 h-6" />
                </a>
              )}
              {socialLinks?.github && (
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                  <Github className="w-6 h-6" />
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="text-center text-gray-500 pt-8 mt-8 border-t border-gray-800">
            <p>
                Powered by <a href="https://www.majesty-developers.com/en" target="_blank" rel="noopener noreferrer" className="hover:text-white underline">Majesty</a>
            </p>
        </div>
      </div>
    </footer>
  );
}

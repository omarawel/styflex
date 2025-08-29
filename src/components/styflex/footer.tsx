
'use client';

import Link from "next/link";
import { Github, Twitter, Facebook, Instagram } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { useEffect, useState } from "react";
import { getSettings, type SocialLinks } from "@/lib/firebase/settings-service";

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
              <li><a href="#" className="text-gray-400 hover:text-white">{t('aboutUs')}</a></li>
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
              {socialLinks?.github && (
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                  <Github className="w-6 h-6" />
                </a>
              )}
              {socialLinks?.twitter && (
                <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                  <Twitter className="w-6 h-6" />
                </a>
              )}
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
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

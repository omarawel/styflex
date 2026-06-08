
'use client';

import React, { useEffect, useState } from 'react';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { LanguageProvider } from '@/context/language-context';
import { CartProvider } from '@/context/cart-context';
import { Header } from '@/components/styflex/header';
import { Footer } from '@/components/styflex/footer';
import { FirebaseClientProvider } from '@/firebase';
import { AuthProvider } from '@/context/auth-provider';
import FcmListener from '@/components/pwa/fcm-listener';
import { usePathname } from 'next/navigation';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/styflex/app-sidebar';
import { getSettings } from '@/lib/firebase/settings-service';

/**
 * A small component to dynamically update the favicon based on Firestore settings.
 */
function FaviconUpdater() {
    useEffect(() => {
        const updateFavicon = async () => {
            const settings = await getSettings();
            if (settings?.faviconUrl) {
                let link = document.querySelector("link[rel*='icon']") as HTMLLinkElement;
                if (!link) {
                    link = document.createElement('link');
                    link.rel = 'icon';
                    document.getElementsByTagName('head')[0].appendChild(link);
                }
                link.href = settings.faviconUrl;
            }
        };
        updateFavicon();
    }, []);

    return null;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const appRoutes = ['/dashboard', '/bookings', '/identity-card', '/settings', '/admin', '/salon', '/add-service', '/feature-request', '/analytics', '/clients', '/manage-calendar', '/marketing', '/staff', '/notifications'];
  const isAppPage = appRoutes.some(p => pathname.startsWith(p)) && !pathname.startsWith('/onboarding');


  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <title>StyFlex - Deine Beauty-Flatrate für Düsseldorf</title>
        <meta name="description" content="Entdecke flexible Beauty-Abos bei den besten Salons der Stadt. Planbar, fair und perfekt für deinen Lifestyle." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
        <link rel="manifest" href="/manifest.json" crossOrigin="use-credentials" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png"></link>
        <meta name="theme-color" content="#B37A59" />
      </head>
      <body className="font-body antialiased">
        <FaviconUpdater />
        <FirebaseClientProvider>
          <AuthProvider>
            <LanguageProvider>
              <CartProvider>
                <ThemeProvider
                  attribute="class"
                  defaultTheme="dark"
                  enableSystem
                  disableTransitionOnChange
                >
                  {isAppPage ? (
                    <SidebarProvider>
                      <AppSidebar />
                      <SidebarInset>
                        <Header isAppPage={true} />
                        <main className="p-4 sm:px-6 sm:py-0">{children}</main>
                      </SidebarInset>
                    </SidebarProvider>
                  ) : (
                    <div className="flex min-h-screen flex-col bg-background">
                      <Header isAppPage={false} />
                      <main className="flex-1">{children}</main>
                      <Footer />
                    </div>
                  )}
                  <Toaster />
                  <FcmListener />
                </ThemeProvider>
              </CartProvider>
            </LanguageProvider>
          </AuthProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}

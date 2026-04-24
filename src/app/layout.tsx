'use client';

import type { Metadata } from 'next';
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

// You can't use metadata in a client component.
// export const metadata: Metadata = {
//   title: 'StyFlex - Deine Beauty-Flatrate für Düsseldorf',
//   description: 'Entdecke flexible Beauty-Abos bei den besten Salons der Stadt. Planbar, fair und perfekt für deinen Lifestyle.',
// };


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <title>StyFlex - Deine Beauty-Flatrate für Düsseldorf</title>
        <meta name="description" content="Entdecke flexible Beauty-Abos bei den besten Salons der Stadt. Planbar, fair und perfekt für deinen Lifestyle." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png"></link>
        <meta name="theme-color" content="#B37A59" />
      </head>
      <body className="font-body antialiased">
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
                  <div className="flex min-h-screen flex-col bg-background">
                    <Header />
                    <main className="flex-1">{children}</main>
                    <Footer />
                  </div>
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

'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, ShoppingCart, LogIn, LogOut, User } from 'lucide-react';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import { LanguageSwitcher } from '../language-switcher';
import { ThemeToggle } from '../theme-toggle';
import React, { useEffect, useState } from 'react';
import { useLanguage } from '@/context/language-context';
import { useCart } from '@/context/cart-context';
import { CartSheet } from './cart-sheet';
import { Badge } from '../ui/badge';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { getHomepageImages } from '@/lib/firebase/homepage-service';
import { SidebarTrigger } from '../ui/sidebar';

export function Header({ isAppPage = false }: { isAppPage?: boolean }) {
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const { t } = useLanguage();
  const { cartItems, setIsCartOpen } = useCart();
  const { user, signOut: firebaseSignOut } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [logoUrl, setLogoUrl] = useState("https://dl.dropboxusercontent.com/scl/fi/iufxmg8xfsptkuw16fgc9/1762879327353.jpg?rlkey=kk0rwpldjdu3dophuue2yrohm&dl=1");

  useEffect(() => {
    async function fetchLogo() {
      const settings = await getHomepageImages();
      if (settings?.logo?.images?.[0]?.imgSrc) {
        setLogoUrl(settings.logo.images[0].imgSrc);
      }
    }
    fetchLogo();
  }, []);

  const isLoggedIn = !!user;

  const handleSignOut = async () => {
    await firebaseSignOut();
    router.push('/');
  };

  const allNavLinks = t('navLinks');
  const navLinks = allNavLinks.filter((link: { href: string; auth: boolean }) => {
    if (link.auth) {
      return isLoggedIn;
    }
    return true;
  });

  return (
    <header className="bg-white dark:bg-white dark:text-black shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
           {isAppPage && <div className='hidden md:block'><SidebarTrigger/></div>}
           <Link href="/" className="flex items-center gap-2">
              <Image 
                src={logoUrl}
                alt="StyFlex Logo"
                width={120}
                height={40}
                className="h-10 w-auto object-contain"
                priority
              />
           </Link>
           {!isAppPage && (
            <nav className="hidden md:flex gap-2">
               {navLinks.map((link: { href: string; label: string }) => (
                <Button asChild variant={pathname.startsWith(link.href) && link.href !== '/' ? 'secondary' : 'ghost'} key={link.href}>
                  <Link href={link.href} className="text-sm font-medium">
                    {link.label}
                  </Link>
                </Button>
              ))}
            </nav>
           )}
        </div>

        <div className="flex items-center gap-2">
           <div className="hidden md:flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
            <Button variant="ghost" size="icon" className="relative" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart className="h-[1.2rem] w-[1.2rem]" />
              {cartItems.length > 0 && (
                <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 justify-center p-0">{cartItems.length}</Badge>
              )}
              <span className="sr-only">Warenkorb öffnen</span>
            </Button>
            {isLoggedIn ? (
              <>
                <Button asChild variant="ghost" size="icon">
                  <Link href="/identity-card">
                    <User className="h-[1.2rem] w-[1.2rem]" />
                    <span className="sr-only">Ausweis</span>
                  </Link>
                </Button>
                <Button variant="ghost" size="icon" onClick={handleSignOut}>
                  <LogOut className="h-[1.2rem] w-[1.2rem]" />
                  <span className="sr-only">Logout</span>
                </Button>
              </>
            ) : (
              <Button asChild variant="ghost" size="icon">
                <Link href="/auth">
                  <LogIn className="h-[1.2rem] w-[1.2rem]" />
                  <span className="sr-only">Login</span>
                </Link>
              </Button>
            )}
          </div>
        </div>

        <div className="md:hidden">
          {isAppPage ? (
              <SidebarTrigger asChild>
                <Button variant="ghost" size="icon"><Menu /></Button>
              </SidebarTrigger>
            ) : (
              <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu />
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Menü</SheetTitle>
                    <SheetDescription className="sr-only">Hauptnavigation und Einstellungen</SheetDescription>
                  </SheetHeader>
                  <nav className="flex flex-col space-y-4 mt-8">
                      {navLinks.map((link: { href: string, label: string }) => (
                      <Link key={link.href} href={link.href} onClick={() => setIsSheetOpen(false)} className="text-lg text-muted-foreground hover:text-primary font-medium transition">
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                  <div className="mt-8 flex items-center gap-4">
                    <LanguageSwitcher />
                    <ThemeToggle />
                    <Button variant="ghost" size="icon" className="relative" onClick={() => { setIsSheetOpen(false); setIsCartOpen(true); }}>
                      <ShoppingCart className="h-[1.2rem] w-[1.2rem]" />
                        {cartItems.length > 0 && (
                          <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 justify-center p-0">{cartItems.length}</Badge>
                        )}
                      <span className="sr-only">Warenkorb öffnen</span>
                    </Button>
                     {isLoggedIn ? (
                      <>
                        <Button asChild variant="ghost" size="icon">
                          <Link href="/identity-card" onClick={() => setIsSheetOpen(false)}>
                            <User className="h-[1.2rem] w-[1.2rem]" />
                            <span className="sr-only">Ausweis</span>
                          </Link>
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => { setIsSheetOpen(false); handleSignOut(); }}>
                          <LogOut className="h-[1.2rem] w-[1.2rem]" />
                          <span className="sr-only">Logout</span>
                        </Button>
                      </>
                      ) : (
                        <Button asChild variant="ghost" size="icon">
                          <Link href="/auth" onClick={() => setIsSheetOpen(false)}>
                            <LogIn className="h-[1.2rem] w-[1.2rem]" />
                            <span className="sr-only">Login</span>
                          </Link>
                        </Button>
                      )}
                  </div>
                </SheetContent>
              </Sheet>
            )}
        </div>
      </div>
      <CartSheet />
    </header>
  );
}

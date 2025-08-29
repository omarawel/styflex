
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, ShoppingCart, LogIn, LogOut } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '../ui/sheet';
import { LanguageSwitcher } from '../language-switcher';
import { ThemeToggle } from '../theme-toggle';
import React from 'react';
import { useLanguage } from '@/context/language-context';
import { useCart } from '@/context/cart-context';
import { CartSheet } from './cart-sheet';
import { Badge } from '../ui/badge';
import { usePathname } from 'next/navigation';

type HeaderProps = {
  isLoggedIn: boolean;
  setIsLoggedIn: (isLoggedIn: boolean) => void;
};

export function Header({ isLoggedIn, setIsLoggedIn }: HeaderProps) {
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const { t } = useLanguage();
  const { cartItems, setIsCartOpen } = useCart();
  const pathname = usePathname();

  const navLinks = t('navLinks');

  return (
    <header className="bg-card shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
           <h1 className="text-2xl font-bold text-foreground">StyFlex</h1>
           <nav className="hidden md:flex gap-4">
               {navLinks.map((link: { href: string; label: string }) => (
                <Link key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  {link.label}
                </Link>
              ))}
              {isLoggedIn && (
                <>
                   <Link href="/dashboard" className={`text-sm font-medium hover:text-primary transition-colors ${pathname.startsWith('/dashboard') ? 'text-primary' : 'text-muted-foreground'}`}>
                      Dashboard
                    </Link>
                    <Link href="/bookings" className={`text-sm font-medium hover:text-primary transition-colors ${pathname.startsWith('/bookings') ? 'text-primary' : 'text-muted-foreground'}`}>
                      Bookings
                    </Link>
                    <Link href="/vip-stylists" className={`text-sm font-medium hover:text-primary transition-colors ${pathname.startsWith('/vip-stylists') ? 'text-primary' : 'text-muted-foreground'}`}>
                      VIP Stylisten
                    </Link>
                </>
              )}
            </nav>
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
            <Button variant="ghost" size="icon" onClick={() => setIsLoggedIn(!isLoggedIn)}>
              {isLoggedIn ? <LogOut className="h-[1.2rem] w-[1.2rem]" /> : <LogIn className="h-[1.2rem] w-[1.2rem]" />}
              <span className="sr-only">{isLoggedIn ? 'Logout' : 'Login'}</span>
            </Button>
          </div>
        </div>

        <div className="md:hidden">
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
                 {isLoggedIn && (
                    <>
                      <Link href="/dashboard" onClick={() => setIsSheetOpen(false)} className="text-lg text-muted-foreground hover:text-primary font-medium transition">
                        Dashboard
                      </Link>
                      <Link href="/bookings" onClick={() => setIsSheetOpen(false)} className="text-lg text-muted-foreground hover:text-primary font-medium transition">
                        Bookings
                      </Link>
                      <Link href="/vip-stylists" onClick={() => setIsSheetOpen(false)} className="text-lg text-muted-foreground hover:text-primary font-medium transition">
                        VIP Stylisten
                      </Link>
                    </>
                  )}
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
                 <Button variant="ghost" size="icon" onClick={() => setIsLoggedIn(!isLoggedIn)}>
                    {isLoggedIn ? <LogOut className="h-[1.2rem] w-[1.2rem]" /> : <LogIn className="h-[1.2rem] w-[1.2rem]" />}
                    <span className="sr-only">{isLoggedIn ? 'Logout' : 'Login'}</span>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <CartSheet />
    </header>
  );
}

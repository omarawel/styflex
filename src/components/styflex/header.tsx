
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown, Menu, ShoppingCart, LogIn, LogOut } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '../ui/sheet';
import { LanguageSwitcher } from '../language-switcher';
import { ThemeToggle } from '../theme-toggle';
import React from 'react';
import { useLanguage } from '@/context/language-context';
import { useCart } from '@/context/cart-context';
import { CartSheet } from './cart-sheet';
import { Badge } from '../ui/badge';

type HeaderProps = {
  isLoggedIn: boolean;
  setIsLoggedIn: (isLoggedIn: boolean) => void;
};

export function Header({ isLoggedIn, setIsLoggedIn }: HeaderProps) {
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const { t } = useLanguage();
  const { cartItems, setIsCartOpen } = useCart();

  const navLinks = t('navLinks');

  return (
    <header className="bg-card shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
           <div className="hidden md:flex items-center gap-2">
            <nav className="hidden md:flex gap-4">
               {navLinks.map((link: { href: string; label: string }) => (
                <Link key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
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
                <h3 className="text-lg font-bold pt-4">{t('forBusinesses')}</h3>
                  <Link href="#" onClick={() => setIsSheetOpen(false)} className="text-muted-foreground hover:text-primary font-medium transition">{t('signIn')}</Link>
                  <Link href="#" onClick={() => setIsSheetOpen(false)} className="text-muted-foreground hover:text-primary font-medium transition">{t('home')}</Link>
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

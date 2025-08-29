'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown, Menu, ShoppingCart } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetDescription } from '../ui/sheet';
import { LanguageSwitcher } from '../language-switcher';
import { ThemeToggle } from '../theme-toggle';
import React from 'react';
import { useLanguage } from '@/context/language-context';
import { useCart } from '@/context/cart-context';
import { CartSheet } from './cart-sheet';
import { Badge } from '../ui/badge';

export function Header() {
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const { t } = useLanguage();
  const { cartItems, setIsCartOpen } = useCart();

  const navLinks = t('navLinks');

  return (
    <header className="bg-card shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <h1 className="text-2xl font-bold text-foreground">StyFlex</h1>
        </Link>
        <nav className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link: { href: string, label: string }) => (
            <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-primary font-medium transition">
              {link.label}
            </Link>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="text-muted-foreground hover:text-primary font-medium transition flex items-center">
                {t('forBusinesses')}
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>{t('signInOrRegister')}</DropdownMenuItem>
              <DropdownMenuItem>{t('home')}</DropdownMenuItem>
              <DropdownMenuItem>{t('payments')}</DropdownMenuItem>
              <DropdownMenuItem>{t('pricing')}</DropdownMenuItem>
              <DropdownMenuItem>{t('blog')}</DropdownMenuItem>
              <DropdownMenuItem>{t('helpAndSupport')}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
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
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
      <CartSheet />
    </header>
  );
}

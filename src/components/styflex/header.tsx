'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown, Menu } from 'lucide-react';
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetDescription } from '../ui/sheet';
import { LanguageSwitcher } from '../language-switcher';
import { ThemeToggle } from '../theme-toggle';
import React from 'react';

const navLinks = [
  { href: '#abos', label: 'Abos' },
  { href: '#vip', label: 'VIP' },
  { href: '#salons', label: 'Salons' },
  { href: '#shop', label: 'Shop' },
];

export function Header() {
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);

  return (
    <header className="bg-card shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <h1 className="text-2xl font-bold text-foreground">StyFlex</h1>
        </Link>
        <nav className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-primary font-medium transition">
              {link.label}
            </Link>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="text-muted-foreground hover:text-primary font-medium transition flex items-center">
                Für Unternehmen
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Anmelden oder registrieren</DropdownMenuItem>
              <DropdownMenuItem>Startseite</DropdownMenuItem>
              <DropdownMenuItem>Zahlungen</DropdownMenuItem>
              <DropdownMenuItem>Preise</DropdownMenuItem>
              <DropdownMenuItem>Blog</DropdownMenuItem>
              <DropdownMenuItem>Hilfe und Support</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
          <div className="md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetTitle className="sr-only">Menü</SheetTitle>
                <SheetDescription className="sr-only">Hauptnavigation und Einstellungen</SheetDescription>
                <nav className="flex flex-col space-y-4 mt-8">
                   {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} onClick={() => setIsSheetOpen(false)} className="text-lg text-muted-foreground hover:text-primary font-medium transition">
                      {link.label}
                    </Link>
                  ))}
                  <h3 className="text-lg font-bold pt-4">Für Unternehmen</h3>
                   <Link href="#" onClick={() => setIsSheetOpen(false)} className="text-muted-foreground hover:text-primary font-medium transition">Anmelden</Link>
                   <Link href="#" onClick={() => setIsSheetOpen(false)} className="text-muted-foreground hover:text-primary font-medium transition">Startseite</Link>
                </nav>
                <div className="mt-8 flex items-center gap-4">
                  <LanguageSwitcher />
                  <ThemeToggle />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}

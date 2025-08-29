'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { LanguageSwitcher } from '../language-switcher';
import { ThemeToggle } from '../theme-toggle';

const HairBrushIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15.5 5.5a3 3 0 0 0-3-3" />
    <path d="M20 9l-8.5 8.5a.5.5 0 0 1-.7-.7L15 13" />
    <path d="M12 15l2-2" />
    <path d="M19 16l-2-2" />
    <path d="M18 11l2-2" />
    <path d="M21 8l-2-2" />
    <path d="M7 15l-1.5 1.5a.5.5 0 0 0 .7.7L8 15" />
    <path d="M5 17l-1.5 1.5a.5.5 0 0 0 .7.7L6 17" />
    <path d="M3 19l-1.5 1.5a.5.5 0 0 0 .7.7L4 19" />
  </svg>
);

const navLinks = [
  { href: '#features', label: 'Dienstleistungen' },
  { href: '#vip', label: 'VIP Service' },
  { href: '#shop', label: 'Shop' },
  { href: '#', label: 'Mein Konto' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? 'bg-background/80 backdrop-blur-sm border-b' : 'bg-transparent'
      }`}
    >
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center gap-2">
          <HairBrushIcon className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">Styflex</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden lg:flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
            <Button asChild variant="ghost">
              <Link href="/login">Anmelden</Link>
            </Button>
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 transition-transform hover:scale-105">
              <Link href="/register">Registrieren</Link>
            </Button>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Navigationsmenü umschalten</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menü</SheetTitle>
                <span className="sr-only">Mobiles Menü</span>
              </SheetHeader>
              <div className="flex flex-col gap-6 p-6">
                <Link href="/" className="flex items-center gap-2">
                  <HairBrushIcon className="h-6 w-6 text-primary" />
                  <span className="text-xl font-bold">Styflex</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="text-lg font-medium transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                        <LanguageSwitcher />
                        <ThemeToggle />
                    </div>
                  <Button asChild variant="outline">
                    <Link href="/login">Anmelden</Link>
                  </Button>
                  <Button asChild>
                    <Link href="/register">Registrieren</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

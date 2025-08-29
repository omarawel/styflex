
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, ShoppingCart, LogIn, LogOut } from 'lucide-react';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import { LanguageSwitcher } from '../language-switcher';
import { ThemeToggle } from '../theme-toggle';
import React from 'react';
import { useLanguage } from '@/context/language-context';
import { useCart } from '@/context/cart-context';
import { CartSheet } from './cart-sheet';
import { Badge } from '../ui/badge';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';

export function Header() {
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const { t } = useLanguage();
  const { cartItems, setIsCartOpen } = useCart();
  const { user, signOut: firebaseSignOut } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const isLoggedIn = !!user;

  const handleSignOut = async () => {
    await firebaseSignOut();
    router.push('/');
  };

  const navLinks = t('navLinks');

  return (
    <header className="bg-card shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
           <Link href="/" className="text-2xl font-bold text-foreground">StyFlex</Link>
           <nav className="hidden md:flex gap-2">
               {navLinks.map((link: { href: string; label: string }) => (
                <Button asChild variant="ghost" key={link.href}>
                  <Link href={link.href} className="text-sm font-medium">
                    {link.label}
                  </Link>
                </Button>
              ))}
              {isLoggedIn && (
                <>
                   <Button asChild variant={pathname.startsWith('/dashboard') ? 'secondary' : 'ghost'}>
                      <Link href="/dashboard" className="text-sm font-medium">
                        Dashboard
                      </Link>
                    </Button>
                    <Button asChild variant={pathname.startsWith('/bookings') ? 'secondary' : 'ghost'}>
                      <Link href="/bookings" className="text-sm font-medium">
                        Bookings
                      </Link>
                    </Button>
                    <Button asChild variant={pathname.startsWith('/vip-stylists') ? 'secondary' : 'ghost'}>
                      <Link href="/vip-stylists" className="text-sm font-medium">
                        VIP Stylisten
                      </Link>
                    </Button>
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
            {isLoggedIn ? (
              <Button variant="ghost" size="icon" onClick={handleSignOut}>
                <LogOut className="h-[1.2rem] w-[1.2rem]" />
                <span className="sr-only">Logout</span>
              </Button>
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
                 {isLoggedIn ? (
                    <Button variant="ghost" size="icon" onClick={() => { setIsSheetOpen(false); handleSignOut(); }}>
                      <LogOut className="h-[1.2rem] w-[1.2rem]" />
                      <span className="sr-only">Logout</span>
                    </Button>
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
        </div>
      </div>
      <CartSheet />
    </header>
  );
}


'use client';

import Link from 'next/link';
import React from 'react';
import { usePathname } from 'next/navigation';
import { SidebarProvider, Sidebar, SidebarTrigger, SidebarInset, SidebarHeader, SidebarContent, SidebarGroup, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter } from "@/components/ui/sidebar";
import { Header } from "@/components/styflex/header";
import { HeroSection } from "@/components/styflex/hero-section";
import { ServiceCategories } from "@/components/styflex/service-categories";
import { BenefitsSection } from "@/components/styflex/benefits-section";
import { PlatformSection } from "@/components/styflex/platform-section";
import { IndustryChoice } from "@/components/styflex/industry-choice";
import { PaymentsSection } from "@/components/styflex/payments-section";
import { ManagementSection } from "@/components/styflex/management-section";
import { SubscriptionsSection } from "@/components/styflex/subscriptions-section";
import { ComparisonSection } from "@/components/styflex/comparison-section";
import { VipServiceSection } from "@/components/styflex/vip-service-section";
import { NfcCardsSection } from "@/components/styflex/nfc-cards-section";
import { ShopSection } from "@/components/styflex/shop-section";
import { SalonsSection } from "@/components/styflex/salons-section";
import { FaqSection } from "@/components/styflex/faq-section";
import { ContactSection } from "@/components/styflex/contact-section";
import { Footer } from "@/components/styflex/footer";
import { LayoutDashboard, Calendar, ShoppingBag, LogIn, LogOut } from "lucide-react";
import DashboardPage from './dashboard/page';
import BookingsPage from './bookings/page';

export default function Home() {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith('/dashboard');
  const isBookings = pathname.startsWith('/bookings');

  // Simulated authentication state
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
            <h1 className="text-2xl font-bold text-foreground">StyFlex Düsseldorf</h1>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              {isLoggedIn && (
                <>
                  <SidebarMenuItem>
                    <Link href="/dashboard" passHref>
                      <SidebarMenuButton tooltip="Dashboard" isActive={pathname.startsWith('/dashboard')}>
                        <LayoutDashboard />
                        Dashboard
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <Link href="/bookings" passHref>
                      <SidebarMenuButton tooltip="Bookings" isActive={pathname.startsWith('/bookings')}>
                        <Calendar />
                        Bookings
                      </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
                </>
              )}
              <SidebarMenuItem>
                 <Link href="/#shop" passHref>
                    <SidebarMenuButton tooltip="Shop">
                    <ShoppingBag />
                    Shop
                    </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton onClick={() => setIsLoggedIn(!isLoggedIn)}>
                        {isLoggedIn ? <LogOut /> : <LogIn />}
                        {isLoggedIn ? 'Logout' : 'Login'}
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="flex min-h-screen flex-col bg-background">
           <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
            <SidebarTrigger className="sm:hidden" />
            <div className="ml-auto">
              <Header />
            </div>
          </header>
          
          <main>
            {isDashboard ? (
                <DashboardPage />
            ) : isBookings ? (
                <BookingsPage />
            ) : (
              <>
                <HeroSection />
                <ServiceCategories />
                <BenefitsSection />
                <PlatformSection />
                <IndustryChoice />
                <PaymentsSection />
                <ManagementSection />
                <SubscriptionsSection />
                <ComparisonSection />
                <VipServiceSection />
                <NfcCardsSection />
                <ShopSection />
                <SalonsSection />
                <FaqSection />
                <ContactSection />
              </>
            )}
          </main>

          <Footer />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

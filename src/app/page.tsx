
'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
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
import DashboardPage from './dashboard/page';
import BookingsPage from './bookings/page';

export default function Home() {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith('/dashboard');
  const isBookings = pathname.startsWith('/bookings');

  // Simulated authentication state
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      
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
  );
}

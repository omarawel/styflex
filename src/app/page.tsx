
'use client';

import React from 'react';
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
import { FeaturedSalonsSection } from '@/components/styflex/featured-salons-section';
import { TrendingAndNewSection } from '@/components/styflex/trending-and-new-section';
import { StatsSection } from '@/components/styflex/stats-section';


export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      
      <main>
          <>
            <HeroSection />
            <ServiceCategories />
            <FeaturedSalonsSection />
            <BenefitsSection />
            <TrendingAndNewSection />
            <PlatformSection />
            <IndustryChoice />
            <PaymentsSection />
            <ManagementSection />
            <SubscriptionsSection />
            <ComparisonSection />
            <NfcCardsSection />
            <VipServiceSection />
            <ShopSection />
            <SalonsSection />
            <StatsSection />
            <FaqSection />
            <ContactSection />
          </>
      </main>

      <Footer />
    </div>
  );
}

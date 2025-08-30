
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
import VipStylistsPage from './vip-stylists/page';
import AuthPage from './auth/page';
import OnboardingPage from './onboarding/page';
import AddServicePage from './add-service/page';
import ManageCalendarPage from './manage-calendar/page';
import ClientsPage from './clients/page';
import AnalyticsPage from './analytics/page';
import MarketingPage from './marketing/page';
import StaffPage from './staff/page';
import SettingsPage from './settings/page';
import NotificationsPage from './notifications/page';
import AdminDashboardPage from './admin/dashboard/page';
import AdminNfcCardsPage from './admin/nfc-cards/page';
import AdminProductsPage from './admin/products/page';
import { FeaturedSalonsSection } from '@/components/styflex/featured-salons-section';
import FeaturedSalonsPage from './featured-salons/page';
import { TrendingAndNewSection } from '@/components/styflex/trending-and-new-section';
import AdminHomepageImagesPage from './admin/homepage-images/page';
import AdminSocialMediaPage from './admin/social-media/page';
import { StatsSection } from '@/components/styflex/stats-section';
import AdminUsersPage from './admin/users/page';
import AboutUsPage from './about-us/page';


export default function Home() {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith('/dashboard');
  const isBookings = pathname.startsWith('/bookings');
  const isVipStylists = pathname.startsWith('/vip-stylists');
  const isAuth = pathname.startsWith('/auth');
  const isOnboarding = pathname.startsWith('/onboarding');
  const isAddService = pathname.startsWith('/add-service');
  const isManageCalendar = pathname.startsWith('/manage-calendar');
  const isClients = pathname.startsWith('/clients');
  const isAnalytics = pathname.startsWith('/analytics');
  const isMarketing = pathname.startsWith('/marketing');
  const isStaff = pathname.startsWith('/staff');
  const isSettings = pathname.startsWith('/settings');
  const isNotifications = pathname.startsWith('/notifications');
  const isAdminDashboard = pathname.startsWith('/admin/dashboard');
  const isAdminUsers = pathname.startsWith('/admin/users');
  const isAdminNfcCards = pathname.startsWith('/admin/nfc-cards');
  const isAdminProducts = pathname.startsWith('/admin/products');
  const isFeaturedSalons = pathname.startsWith('/featured-salons');
  const isAdminHomepageImages = pathname.startsWith('/admin/homepage-images');
  const isAdminSocialMedia = pathname.startsWith('/admin/social-media');
  const isAboutUs = pathname.startsWith('/about-us');


  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      
      <main>
        {isDashboard ? (
            <DashboardPage />
        ) : isBookings ? (
            <BookingsPage />
        ) : isVipStylists ? (
            <VipStylistsPage />
        ) : isAuth ? (
            <AuthPage />
        ) : isOnboarding ? (
            <OnboardingPage />
        ) : isAddService ? (
            <AddServicePage />
        ) : isManageCalendar ? (
            <ManageCalendarPage />
        ) : isClients ? (
            <ClientsPage />
        ) : isAnalytics ? (
            <AnalyticsPage />
        ) : isMarketing ? (
            <MarketingPage />
        ) : isStaff ? (
            <StaffPage />
        ) : isSettings ? (
            <SettingsPage />
        ) : isNotifications ? (
            <NotificationsPage />
        ) : isAdminDashboard ? (
            <AdminDashboardPage />
        ) : isAdminUsers ? (
            <AdminUsersPage />
        ) : isAdminNfcCards ? (
            <AdminNfcCardsPage />
        ) : isAdminProducts ? (
            <AdminProductsPage />
        ) : isFeaturedSalons ? (
            <FeaturedSalonsPage />
        ) : isAdminHomepageImages ? (
            <AdminHomepageImagesPage />
        ) : isAdminSocialMedia ? (
            <AdminSocialMediaPage />
        ) : isAboutUs ? (
            <AboutUsPage />
        ) : (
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
        )}
      </main>

      <Footer />
    </div>
  );
}

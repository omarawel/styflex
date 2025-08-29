import { CtaSection } from '@/components/landing/cta-section';
import { FeaturesSection } from '@/components/landing/features-section';
import { Footer } from '@/components/landing/footer';
import { Header } from '@/components/landing/header';
import { HeroSection } from '@/components/landing/hero-section';
import { ShopSection } from '@/components/landing/shop-section';
import { TestimonialsSection } from '@/components/landing/testimonials-section';
import { VipSection } from '@/components/landing/vip-section';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <TestimonialsSection />
        <VipSection />
        <ShopSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}

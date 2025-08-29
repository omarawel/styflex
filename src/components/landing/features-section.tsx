import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { DollarSign, Home, CalendarCheck } from 'lucide-react';

const features = [
  {
    icon: <CalendarCheck className="h-8 w-8 text-primary" />,
    title: 'Subscription Models',
    description: 'Save time and money with our convenient subscription plans for your regular beauty needs.',
  },
  {
    icon: <Home className="h-8 w-8 text-primary" />,
    title: 'VIP Home Service',
    description: 'Enjoy professional beauty treatments in the comfort of your own home with our exclusive VIP service.',
  },
  {
    icon: <DollarSign className="h-8 w-8 text-primary" />,
    title: 'Marketplace',
    description: 'Discover and purchase top-quality beauty products curated by our expert stylists.',
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 sm:py-28 bg-secondary/50 dark:bg-secondary/20">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">Why Styflex?</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We are reinventing the beauty experience, making it more convenient, personalized, and rewarding.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <Card key={i} className="transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader>
                <div className="mb-4">{feature.icon}</div>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription className="pt-2">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

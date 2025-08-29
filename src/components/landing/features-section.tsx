import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { DollarSign, Home, CalendarCheck } from 'lucide-react';

const features = [
  {
    icon: <CalendarCheck className="h-8 w-8 text-primary" />,
    title: 'Abonnement-Modelle',
    description: 'Sparen Sie Zeit und Geld mit unseren praktischen Abonnements für Ihre regelmäßigen Schönheitsbedürfnisse.',
  },
  {
    icon: <Home className="h-8 w-8 text-primary" />,
    title: 'VIP-Heimservice',
    description: 'Genießen Sie professionelle Schönheitsbehandlungen bequem von zu Hause aus mit unserem exklusiven VIP-Service.',
  },
  {
    icon: <DollarSign className="h-8 w-8 text-primary" />,
    title: 'Marktplatz',
    description: 'Entdecken und kaufen Sie hochwertige Schönheitsprodukte, die von unseren erfahrenen Stylisten zusammengestellt wurden.',
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 sm:py-28 bg-secondary/50 dark:bg-secondary/20">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">Warum Styflex?</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Wir erfinden das Schönheit-Erlebnis neu, indem wir es bequemer, persönlicher und lohnender machen.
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

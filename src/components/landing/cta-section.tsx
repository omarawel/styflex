import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function CtaSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container text-center">
        <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Bereit für Ihre Beauty-Revolution?
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Treten Sie Styflex noch heute bei und erleben Sie die Zukunft der Beauty-Dienstleistungen. Mühelose Buchung, exklusive Abonnements und VIP-Behandlungen erwarten Sie.
        </p>
        <div className="mt-8">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transition-transform hover:scale-105">
            <Link href="#">Jetzt abonnieren</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function CtaSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container text-center">
        <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Ready for Your Beauty Revolution?
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Join Styflex today and experience the future of beauty services. Effortless booking, exclusive subscriptions, and VIP treatments await.
        </p>
        <div className="mt-8">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transition-transform hover:scale-105">
            <Link href="#">Subscribe Now</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

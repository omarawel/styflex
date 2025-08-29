import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Image from 'next/image';

export function VipSection() {
  return (
    <section id="vip" className="py-20 sm:py-28">
      <div className="container grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <div className="lg:order-2">
          <Image
            src="https://picsum.photos/600/500"
            alt="VIP Service"
            width={600}
            height={500}
            className="rounded-xl shadow-2xl"
            data-ai-hint="luxury service"
          />
        </div>
        <div className="lg:order-1">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                Erleben Sie die VIP-Behandlung
              </CardTitle>
              <CardDescription className="pt-2 text-base">
                Gönnen Sie sich unsere erstklassigen Beauty-Services für zu Hause. Perfekt für besondere Anlässe oder wenn Sie sich einfach nur verwöhnen lassen möchten. Füllen Sie das Formular aus, um eine Buchung anzufragen.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Vollständiger Name</Label>
                  <Input id="name" placeholder="Geben Sie Ihren Namen ein" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Standort</Label>
                  <Input id="location" placeholder="z.B. Ihre Stadt" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="service">Gewünschter Service</Label>
                  <Input id="service" placeholder="z.B. Braut-Make-up, Haarstyling" />
                </div>
                <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  VIP-Service buchen
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

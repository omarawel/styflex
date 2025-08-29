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
                Experience the VIP Treatment
              </CardTitle>
              <CardDescription className="pt-2 text-base">
                Indulge in our premium at-home beauty services. Perfect for special occasions or when you simply deserve to be pampered. Fill out the form to request a booking.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="Enter your name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="e.g., Your City" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="service">Desired Service</Label>
                  <Input id="service" placeholder="e.g., Bridal Makeup, Hair Styling" />
                </div>
                <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Book VIP Service
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

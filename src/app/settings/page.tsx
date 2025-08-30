
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from "@/components/ui/badge";
import { Check, Star } from "lucide-react";
import { ServiceManager } from "@/components/settings/service-manager";
import { useAuth } from "@/context/auth-context";
import { Skeleton } from "@/components/ui/skeleton";

const timeOptions = [
    'geschlossen', '08:00 - 17:00', '09:00 - 18:00', '10:00 - 19:00', '11:00 - 20:00',
];

const openingHours = {
    monday: '09:00 - 18:00',
    tuesday: '09:00 - 18:00',
    wednesday: '09:00 - 18:00',
    thursday: '09:00 - 18:00',
    friday: '09:00 - 18:00',
    saturday: '10:00 - 16:00',
    sunday: 'geschlossen',
};

export default function SettingsPage() {
    const { user, loading } = useAuth();

    if (loading || !user) {
        return (
            <div className="p-4 md:p-8">
                 <div className="max-w-6xl mx-auto">
                    <div className="mb-8">
                        <Skeleton className="h-8 w-1/2 mb-2" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                         <div className="md:col-span-1 space-y-2">
                             <Skeleton className="h-10 w-full" />
                             <Skeleton className="h-10 w-full" />
                             <Skeleton className="h-10 w-full" />
                             <Skeleton className="h-10 w-full" />
                         </div>
                         <div className="md:col-span-4">
                             <Skeleton className="h-96 w-full" />
                         </div>
                     </div>
                 </div>
            </div>
        )
    }

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
            <h1 className="text-3xl font-bold">Salon-Einstellungen</h1>
            <p className="text-muted-foreground">Verwalten Sie hier Ihr öffentliches Profil und Ihre Salon-Details.</p>
        </div>
        <Tabs defaultValue="profile" className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <TabsList className="md:col-span-1 flex flex-col h-auto items-stretch bg-transparent p-0 border-0">
                <TabsTrigger value="profile">Profil</TabsTrigger>
                <TabsTrigger value="services">Dienstleistungen</TabsTrigger>
                <TabsTrigger value="hours">Öffnungszeiten</TabsTrigger>
                <TabsTrigger value="subscription">Abonnement & Badge</TabsTrigger>
            </TabsList>
            <div className="md:col-span-4">
                <TabsContent value="profile">
                    <Card>
                    <CardHeader>
                        <CardTitle>Salonprofil</CardTitle>
                        <CardDescription>Diese Informationen werden öffentlich auf Ihrer Salon-Seite angezeigt.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                        <Label htmlFor="salonName">Name des Salons</Label>
                        <Input id="salonName" defaultValue="Glamour Studio" />
                        </div>
                        <div className="space-y-2">
                        <Label htmlFor="address">Adresse</Label>
                        <Input id="address" defaultValue="Musterstraße 1, 40213 Düsseldorf" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="phone">Telefonnummer</Label>
                                <Input id="phone" type="tel" defaultValue="+49 211 1234567" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="website">Webseite</Label>
                                <Input id="website" type="url" defaultValue="https://www.glamour-studio.de" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="description">Beschreibung</Label>
                            <Textarea id="description" defaultValue="Unser Salon bietet eine entspannte Atmosphäre und erstklassigen Service." rows={4} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="specialties">Spezialgebiete</Label>
                            <Input id="specialties" defaultValue="Balayage, Herrenhaarschnitte, Hochzeitsfrisuren" />
                        </div>
                    </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="services">
                    <Card>
                    <CardHeader>
                        <CardTitle>Dienstleistungen verwalten</CardTitle>
                        <CardDescription>Fügen Sie Ihre Dienstleistungen hinzu, bearbeiten oder entfernen Sie sie.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <ServiceManager salonId={user.uid} />
                    </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="hours">
                    <Card>
                    <CardHeader>
                        <CardTitle>Öffnungszeiten</CardTitle>
                        <CardDescription>Legen Sie Ihre wöchentlichen Öffnungszeiten fest.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            {Object.keys(openingHours).map((day) => (
                                <div key={day} className="space-y-2">
                                    <Label className="capitalize">{day}</Label>
                                    <Select defaultValue={openingHours[day as keyof typeof openingHours]}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {timeOptions.map(time => (
                                                <SelectItem key={time} value={time}>{time}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="subscription">
                    <Card>
                        <CardHeader>
                            <CardTitle>Abonnement & Badge-Status</CardTitle>
                            <CardDescription>Verwalten Sie Ihren Badge und profitieren Sie von mehr Vorteilen.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex justify-between items-center p-4 border rounded-lg bg-secondary/30">
                                <div>
                                    <p className="font-semibold">Ihr aktueller Status</p>
                                    <Badge variant="outline" className="mt-1">Standard Badge</Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">Aktiv seit: 2024-07-01</p>
                            </div>

                            <Card className="border-primary border-2 shadow-lg">
                                <CardHeader>
                                    <div className="flex items-center gap-3">
                                        <Star className="w-6 h-6 text-yellow-500" />
                                        <CardTitle>Upgrade zum Premium Badge</CardTitle>
                                    </div>
                                    <CardDescription>Heben Sie sich von der Konkurrenz ab und gewinnen Sie mehr Kunden.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-2">
                                            <Check className="w-5 h-5 text-primary" />
                                            <span>Höhere Sichtbarkeit mit "Empfohlen von StyFlex"-Label</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <Check className="w-5 h-5 text-primary" />
                                            <span>70% Provision auf alle Zusatzleistungen</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <Check className="w-5 h-5 text-primary" />
                                            <span>Exklusiver Zugang zu Marketing-Events und Kampagnen</span>
                                        </li>
                                    </ul>
                                </CardContent>
                                <CardFooter className="flex justify-between items-center">
                                    <p className="text-2xl font-bold">€49.99 <span className="text-sm font-normal text-muted-foreground">/ einmalig</span></p>
                                    <Button>Jetzt upgraden</Button>
                                </CardFooter>
                            </Card>
                        </CardContent>
                    </Card>
                </TabsContent>
                <div className="mt-6 flex justify-end">
                    <Button>Änderungen speichern</Button>
                </div>
            </div>
        </Tabs>
      </div>
    </div>
  );
}


'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Settings, Calendar, Users, LineChart, Megaphone, UsersRound, Star, QrCode } from "lucide-react";
import Link from "next/link";

export function SalonQuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Salon Management</CardTitle>
        <CardDescription>Schnellzugriffe für Ihr Unternehmen.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <Button asChild variant="default">
          <Link href="/salon/scanner">
            <QrCode className="mr-2 h-4 w-4" /> Kunden-Code scannen
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/feature-request">
            <Star className="mr-2 h-4 w-4" /> Auf Startseite werben
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/add-service">
            <PlusCircle className="mr-2 h-4 w-4" /> Neue Dienstleistung
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/manage-calendar">
            <Calendar className="mr-2 h-4 w-4" /> Kalender verwalten
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/clients">
            <Users className="mr-2 h-4 w-4" /> Kunden ansehen
          </Link>
        </Button>
         <Button asChild variant="outline">
          <Link href="/analytics">
            <LineChart className="mr-2 h-4 w-4" /> Analytics & Berichte
          </Link>
        </Button>
         <Button asChild variant="outline">
          <Link href="/marketing">
            <Megaphone className="mr-2 h-4 w-4" /> Marketing-Tools
          </Link>
        </Button>
         <Button asChild variant="outline">
          <Link href="/staff">
            <UsersRound className="mr-2 h-4 w-4" /> Mitarbeiter verwalten
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/settings">
            <Settings className="mr-2 h-4 w-4" /> Salon-Profil bearbeiten
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}

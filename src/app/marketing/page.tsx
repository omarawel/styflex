
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { BadgePercent, Mail, Share2, Star, PlusCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function MarketingPage() {
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const handleSave = async (campaignName: string) => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast({
      title: "Kampagne gespeichert!",
      description: `Ihre "${campaignName}"-Kampagne wurde aktualisiert.`
    });
    setIsSaving(false);
  };

  const handleSendNewsletter = async () => {
     setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast({
      title: "Newsletter versendet!",
      description: "Ihr Newsletter wird an Ihre Abonnenten gesendet."
    });
    setIsSaving(false);
  }

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h1 className="text-3xl font-bold">Marketing-Tools</h1>
            <p className="text-muted-foreground">Steigern Sie Ihre Reichweite und Kundenbindung.</p>
        </div>
        <Button onClick={() => toast({ title: "In Kürze verfügbar", description: "Die Erstellung neuer Kampagnen wird bald möglich sein."})}>
            <PlusCircle className="mr-2 h-4 w-4" /> Neue Kampagne erstellen
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
                <BadgePercent className="w-6 h-6 text-primary" />
                <CardTitle>Rabattaktionen</CardTitle>
            </div>
            <CardDescription>Erstellen Sie zeitlich begrenzte Angebote, um neue Kunden zu gewinnen.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="discount-name">Aktionsname</Label>
              <Input id="discount-name" placeholder="z.B. 20% Sommer-Rabatt" />
            </div>
            <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <Label htmlFor="discount-value">Rabattwert (%)</Label>
                    <Input id="discount-value" type="number" placeholder="z.B. 20" />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="discount-code">Rabatt-Code</Label>
                    <Input id="discount-code" placeholder="SOMMER20" />
                </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between items-center">
             <div className="flex items-center space-x-2">
                <Switch id="discount-active" />
                <Label htmlFor="discount-active">Aktion aktivieren</Label>
            </div>
            <Button onClick={() => handleSave("Rabattaktion")} disabled={isSaving}>
                {isSaving ? "Speichern..." : "Speichern"}
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
             <div className="flex items-center gap-3">
                <Mail className="w-6 h-6 text-primary" />
                <CardTitle>E-Mail-Kampagnen</CardTitle>
            </div>
            <CardDescription>Senden Sie Newsletter an Ihre Kunden.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email-subject">Betreff</Label>
              <Input id="email-subject" placeholder="Unsere neuen Sommer-Angebote!" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email-content">Nachricht</Label>
              <Textarea id="email-content" placeholder="Liebe Kunden..." rows={3} />
            </div>
          </CardContent>
           <CardFooter>
            <Button className="w-full" onClick={handleSendNewsletter} disabled={isSaving}>
                {isSaving ? "Wird gesendet..." : "Newsletter versenden"}
            </Button>
          </CardFooter>
        </Card>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <Share2 className="w-6 h-6 text-primary" />
                        <CardTitle>Social Media</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Button variant="outline" className="w-full">Mit Facebook verbinden</Button>
                    <Button variant="outline" className="w-full">Mit Instagram verbinden</Button>
                </CardContent>
            </Card>
            <Card className="lg:col-span-2">
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <Star className="w-6 h-6 text-primary" />
                        <CardTitle>Treueprogramm</CardTitle>
                    </div>
                    <CardDescription>Belohnen Sie Ihre Stammkunden und fördern Sie Wiederholungsbesuche.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row justify-between items-center p-6 border rounded-lg">
                    <div>
                        <p className="font-semibold">Treuepunkte-System</p>
                        <p className="text-sm text-muted-foreground">Kunden sammeln bei jedem Besuch Punkte.</p>
                    </div>
                     <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                        <Switch id="loyalty-active" defaultChecked />
                        <Label htmlFor="loyalty-active">Aktiviert</Label>
                    </div>
                </CardContent>
                 <CardFooter className="pt-4 flex justify-end">
                    <Button onClick={() => handleSave("Treueprogramm")} disabled={isSaving}>
                        {isSaving ? "Speichern..." : "Speichern"}
                    </Button>
                </CardFooter>
            </Card>
       </div>
    </div>
  );
}

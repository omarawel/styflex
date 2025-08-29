
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function AddServicePage() {
  return (
    <div className="p-4 md:p-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>Neue Dienstleistung hinzufügen</CardTitle>
          <CardDescription>Fügen Sie die Details Ihrer neuen Dienstleistung hinzu, um sie für Kunden buchbar zu machen.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="serviceName">Name der Dienstleistung</Label>
              <Input id="serviceName" placeholder="z.B. Klassischer Haarschnitt" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Beschreibung</Label>
              <Textarea id="description" placeholder="Beschreiben Sie, was diese Dienstleistung beinhaltet." />
            </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="price">Preis (€)</Label>
                    <Input id="price" type="number" placeholder="z.B. 45" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="duration">Dauer (Minuten)</Label>
                    <Input id="duration" type="number" placeholder="z.B. 30" />
                </div>
            </div>
            <Button type="submit" className="w-full">Dienstleistung speichern</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

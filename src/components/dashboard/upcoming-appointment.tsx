
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Scissors } from "lucide-react";

export function UpcomingAppointment() {
  return (
    <Card className="bg-gradient-to-r from-primary/10 to-transparent">
      <CardHeader>
        <CardTitle className="text-xl">Ihr nächster Termin</CardTitle>
        <CardDescription>Wir freuen uns auf Sie!</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-3">
                <p className="font-bold text-lg text-foreground">Classic Haircut bei Glam Studio Altstadt</p>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>Morgen, 28. Juli</span>
                </div>
                 <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>14:30</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>Altstadt, Düsseldorf</span>
                </div>
            </div>
            <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
                <Button>Details ansehen</Button>
                <Button variant="outline">Termin verschieben</Button>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

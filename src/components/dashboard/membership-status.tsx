
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Award } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export function MembershipStatus() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Award className="w-6 h-6 text-yellow-500"/>
            Mitgliedschafts-Status
        </CardTitle>
        <CardDescription>Ihre Vorteile und Ihr Fortschritt</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
            <div className="flex justify-between items-center mb-1">
                <p className="font-bold text-primary">StyFlex Premium</p>
                <p className="text-sm font-medium text-muted-foreground">3/5 Buchungen</p>
            </div>
            <Progress value={60} />
            <p className="text-xs text-muted-foreground mt-1">Noch 2 Buchungen bis zum nächsten Treue-Bonus!</p>
        </div>
        <Button variant="outline" className="w-full">
          Alle Vorteile ansehen
        </Button>
      </CardContent>
    </Card>
  );
}

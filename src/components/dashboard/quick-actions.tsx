
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Repeat, Star } from "lucide-react";

export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Manage your beauty life.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <Button variant="outline">
          <Repeat className="mr-2 h-4 w-4" /> Rebook Last Service
        </Button>
        <Button variant="outline">
          <Calendar className="mr-2 h-4 w-4" /> View Your Calendar
        </Button>
        <Button variant="outline">
          <Star className="mr-2 h-4 w-4" /> Rate a Salon
        </Button>
      </CardContent>
    </Card>
  );
}

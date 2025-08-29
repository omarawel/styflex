
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Settings, Calendar, Users, LineChart, Megaphone, UsersRound } from "lucide-react";

export function SalonQuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Salon Management</CardTitle>
        <CardDescription>Quick actions for your business.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <Button variant="outline">
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Service
        </Button>
        <Button variant="outline">
          <Calendar className="mr-2 h-4 w-4" /> Manage Calendar
        </Button>
        <Button variant="outline">
          <Users className="mr-2 h-4 w-4" /> View Clients
        </Button>
         <Button variant="outline">
          <LineChart className="mr-2 h-4 w-4" /> Analytics & Reports
        </Button>
         <Button variant="outline">
          <Megaphone className="mr-2 h-4 w-4" /> Marketing Tools
        </Button>
         <Button variant="outline">
          <UsersRound className="mr-2 h-4 w-4" /> Manage Staff
        </Button>
        <Button variant="outline">
          <Settings className="mr-2 h-4 w-4" /> Edit Salon Profile
        </Button>
      </CardContent>
    </Card>
  );
}

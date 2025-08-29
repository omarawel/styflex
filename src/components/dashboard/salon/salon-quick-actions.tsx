
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Settings, Calendar, Users, LineChart, Megaphone, UsersRound } from "lucide-react";
import Link from "next/link";

export function SalonQuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Salon Management</CardTitle>
        <CardDescription>Quick actions for your business.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <Button asChild variant="outline">
          <Link href="/add-service">
            <PlusCircle className="mr-2 h-4 w-4" /> Add New Service
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/manage-calendar">
            <Calendar className="mr-2 h-4 w-4" /> Manage Calendar
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/clients">
            <Users className="mr-2 h-4 w-4" /> View Clients
          </Link>
        </Button>
         <Button asChild variant="outline">
          <Link href="/analytics">
            <LineChart className="mr-2 h-4 w-4" /> Analytics & Reports
          </Link>
        </Button>
         <Button asChild variant="outline">
          <Link href="/marketing">
            <Megaphone className="mr-2 h-4 w-4" /> Marketing Tools
          </Link>
        </Button>
         <Button asChild variant="outline">
          <Link href="/staff">
            <UsersRound className="mr-2 h-4 w-4" /> Manage Staff
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/settings">
            <Settings className="mr-2 h-4 w-4" /> Edit Salon Profile
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}

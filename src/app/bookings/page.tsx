
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Calendar } from "lucide-react";

export default function BookingsPage() {
  return (
    <div className="p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle>My Bookings</CardTitle>
          <CardDescription>View and manage your upcoming and past appointments.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground h-64 border-2 border-dashed rounded-lg">
            <Calendar className="w-12 h-12 mb-4" />
            <p>You have no upcoming bookings.</p>
            <p className="text-sm">When you book a service, it will appear here.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

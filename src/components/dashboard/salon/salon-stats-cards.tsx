
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Calendar, Users, DollarSign, Star } from "lucide-react";

const stats = [
  { title: "Today's Bookings", value: "8", icon: <Calendar className="w-6 h-6 text-primary" /> },
  { title: "Total Revenue (Month)", value: "€4,250", icon: <DollarSign className="w-6 h-6 text-primary" /> },
  { title: "New Clients (Month)", value: "23", icon: <Users className="w-6 h-6 text-primary" /> },
  { title: "Average Rating", value: "4.9", icon: <Star className="w-6 h-6 text-primary" /> },
];

export function SalonStatsCards() {
  return (
    <>
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </>
  );
}

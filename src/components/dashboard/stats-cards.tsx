
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Calendar, Heart, ShoppingBag } from "lucide-react";

const stats = [
  { title: "Upcoming Bookings", value: "2", icon: <Calendar className="w-6 h-6 text-primary" /> },
  { title: "Favorite Salons", value: "5", icon: <Heart className="w-6 h-6 text-red-500" /> },
  { title: "Total Orders", value: "12", icon: <ShoppingBag className="w-6 h-6 text-green-500" /> },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
    </div>
  );
}

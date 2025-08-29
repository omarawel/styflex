
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const activities = [
  {
    salon: "Glam Studio Altstadt",
    service: "Haircut & Styling",
    date: "2 days ago",
    img: "https://picsum.photos/100/100",
  },
  {
    salon: "Chic Salon Oberkassel",
    service: "Manicure",
    date: "1 week ago",
    img: "https://picsum.photos/101/101",
  },
  {
    salon: "Elegance Spa Flingern",
    service: "Wellness Package",
    date: "3 weeks ago",
    img: "https://picsum.photos/102/102",
  },
];

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Your latest bookings and reviews.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.salon} className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src={activity.img} alt={activity.salon} />
                <AvatarFallback>{activity.salon.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-medium">{activity.salon}</p>
                <p className="text-sm text-muted-foreground">{activity.service}</p>
              </div>
              <p className="text-sm text-muted-foreground">{activity.date}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

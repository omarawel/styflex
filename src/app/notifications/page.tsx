
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Bell, Calendar, Star, UserPlus } from "lucide-react";

const notifications = [
  {
    type: "new_booking",
    icon: <Calendar className="w-5 h-5 text-green-500" />,
    title: "Neue Buchung!",
    description: "Anna Müller hat einen 'Klassischen Haarschnitt' für morgen um 14:30 Uhr gebucht.",
    time: "vor 5 Minuten",
    read: false,
  },
  {
    type: "new_client",
    icon: <UserPlus className="w-5 h-5 text-blue-500" />,
    title: "Neuer Kunde registriert",
    description: "Ben Weber hat sich über Ihre Salon-Seite registriert.",
    time: "vor 2 Stunden",
    read: false,
  },
  {
    type: "review",
    icon: <Star className="w-5 h-5 text-yellow-500" />,
    title: "Neue Bewertung erhalten",
    description: "David Klein hat Ihnen eine 5-Sterne-Bewertung hinterlassen.",
    time: "vor 1 Tag",
    read: true,
  },
  {
    type: "reminder",
    icon: <Bell className="w-5 h-5 text-purple-500" />,
    title: "System-Update",
    description: "Ihr Premium-Badge wurde erfolgreich aktiviert. Herzlichen Glückwunsch!",
    time: "vor 3 Tagen",
    read: true,
  },
];

export default function NotificationsPage() {
  return (
    <div className="p-4 md:p-8">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Benachrichtigungen</CardTitle>
          <CardDescription>Behalten Sie den Überblick über wichtige Aktivitäten in Ihrem Salon.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {notifications.map((notification, index) => (
              <div key={index} className={`flex items-start gap-4 p-4 rounded-lg ${!notification.read ? 'bg-secondary/50' : ''}`}>
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-background flex items-center justify-center mt-1">
                    {notification.icon}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold">{notification.title}</p>
                    <p className="text-xs text-muted-foreground">{notification.time}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">{notification.description}</p>
                </div>
                 {!notification.read && <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

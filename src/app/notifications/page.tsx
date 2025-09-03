
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Bell, Calendar, Star, UserPlus } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useEffect, useState } from "react";
import { getNotifications, markAllNotificationsAsRead, type Notification } from "@/lib/firebase/notification-service";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDistanceToNow } from "date-fns";
import { de } from "date-fns/locale";

function NotificationIcon({ type }: { type: string }) {
    switch (type) {
        case "new_booking":
            return <Calendar className="w-5 h-5 text-green-500" />;
        case "new_review":
            return <Star className="w-5 h-5 text-yellow-500" />;
        case "new_client": // Placeholder for future use
            return <UserPlus className="w-5 h-5 text-blue-500" />;
        default:
            return <Bell className="w-5 h-5 text-purple-500" />;
    }
}

function NotificationsPageLoader() {
    return (
        <div className="p-4 md:p-8">
            <Card className="max-w-3xl mx-auto">
                <CardHeader>
                    <Skeleton className="h-8 w-1/2" />
                    <Skeleton className="h-4 w-3/4" />
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="flex items-start gap-4 p-4">
                                <Skeleton className="w-8 h-8 rounded-full mt-1" />
                                <div className="flex-1 space-y-2">
                                    <Skeleton className="h-4 w-3/4" />
                                    <Skeleton className="h-3 w-full" />
                                </div>
                                <Skeleton className="w-2 h-2 rounded-full mt-2" />
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}


export default function NotificationsPage() {
  const { user, loading } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const fetchNotifications = async () => {
        if (user?.uid) {
            try {
                const fetchedNotifications = await getNotifications(user.uid);
                setNotifications(fetchedNotifications);
                
                // Mark all as read after fetching
                if (fetchedNotifications.some(n => !n.read)) {
                    await markAllNotificationsAsRead(user.uid);
                }

            } catch (error) {
                console.error("Failed to fetch notifications:", error);
            } finally {
                setIsLoading(false);
            }
        } else if (!loading) {
            setIsLoading(false);
        }
    };
    fetchNotifications();
  }, [user, loading]);

  if (loading || isLoading) {
    return <NotificationsPageLoader />;
  }

  return (
    <div className="p-4 md:p-8">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Benachrichtigungen</CardTitle>
          <CardDescription>Behalten Sie den Überblick über wichtige Aktivitäten in Ihrem Salon.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {notifications.length > 0 ? (
                notifications.map((notification) => {
                    const dateText = formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true, locale: de });
                    return (
                        <div key={notification.id} className={`flex items-start gap-4 p-4 rounded-lg ${!notification.read ? 'bg-secondary/50' : ''}`}>
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-background flex items-center justify-center mt-1">
                                <NotificationIcon type={notification.type} />
                            </div>
                            <div className="flex-1">
                            <div className="flex justify-between items-center">
                                <p className="font-semibold">{notification.title}</p>
                                <p className="text-xs text-muted-foreground">{dateText}</p>
                            </div>
                            <p className="text-sm text-muted-foreground">{notification.description}</p>
                            </div>
                            {!notification.read && <div className="w-2 h-2 rounded-full bg-primary mt-2 animate-pulse"></div>}
                        </div>
                    )
                })
            ) : (
                 <div className="border-2 border-dashed rounded-lg h-48 flex items-center justify-center">
                    <p className="text-muted-foreground text-center">Keine neuen Benachrichtigungen.</p>
                 </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/context/auth-context";
import { useEffect, useState } from "react";
import { collection, query, where, getDocs, orderBy, limit, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { Skeleton } from "../ui/skeleton";
import { differenceInDays, formatDistanceToNow } from "date-fns";
import { de } from "date-fns/locale";

interface Booking {
  id: string;
  salon: string;
  services: string[];
  date: Timestamp;
}

function RecentActivityLoader() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="h-4 w-1/3 mt-2" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
              <Skeleton className="h-3 w-1/4" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}


export function RecentActivity() {
  const { user, loading } = useAuth();
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchRecentBookings = async () => {
      if (user) {
        try {
          const q = query(
            collection(db, "bookings"),
            where("userId", "==", user.uid),
            where("date", "<", new Date()),
            orderBy("date", "desc"),
            limit(3)
          );
          const querySnapshot = await getDocs(q);
          const bookings = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking));
          setRecentBookings(bookings);
        } catch (error) {
          console.error("Error fetching recent bookings:", error);
        } finally {
          setIsLoading(false);
        }
      } else if (!loading) {
        setIsLoading(false);
      }
    };

    fetchRecentBookings();
  }, [user, loading]);

  if (isLoading) {
    return <RecentActivityLoader />;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Letzte Aktivitäten</CardTitle>
        <CardDescription>Deine letzten Buchungen und Bewertungen.</CardDescription>
      </CardHeader>
      <CardContent>
        {recentBookings.length > 0 ? (
          <div className="space-y-4">
            {recentBookings.map((activity) => {
               const activityDate = new Date(activity.date.seconds * 1000);
               const dateText = differenceInDays(new Date(), activityDate) > 7 
                ? activityDate.toLocaleDateString('de-DE')
                : formatDistanceToNow(activityDate, { addSuffix: true, locale: de });

              return (
                <div key={activity.id} className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={`https://picsum.photos/seed/${activity.salon}/100/100`} alt={activity.salon} />
                    <AvatarFallback>{activity.salon.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium">{activity.salon}</p>
                    <p className="text-sm text-muted-foreground">{activity.services.join(', ')}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">{dateText}</p>
                </div>
            )})}
          </div>
        ) : (
           <p className="text-muted-foreground text-center">Noch keine Aktivitäten vorhanden.</p>
        )}
      </CardContent>
    </Card>
  );
}

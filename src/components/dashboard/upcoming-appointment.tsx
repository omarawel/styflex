
'use client'

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Scissors } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useEffect, useState } from "react";
import { collection, query, where, getDocs, orderBy, limit, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import Link from "next/link";
import { Skeleton } from "../ui/skeleton";

interface Booking {
  id: string;
  salon: string;
  services: string[];
  date: Timestamp;
  time: string;
}

export function UpcomingAppointment() {
  const { user, loading } = useAuth();
  const [nextBooking, setNextBooking] = useState<Booking | null>(null);
  const [isLoadingBooking, setIsLoadingBooking] = useState(true);

  useEffect(() => {
    const fetchNextBooking = async () => {
      if (user) {
        try {
          const q = query(
            collection(db, "bookings"),
            where("userId", "==", user.uid),
            where("date", ">=", new Date()),
            orderBy("date", "asc"),
            limit(1)
          );
          const querySnapshot = await getDocs(q);
          if (!querySnapshot.empty) {
            setNextBooking({ id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() } as Booking);
          }
        } catch (error) {
          console.error("Error fetching next booking:", error);
        } finally {
          setIsLoadingBooking(false);
        }
      } else if (!loading) {
        setIsLoadingBooking(false);
      }
    };

    fetchNextBooking();
  }, [user, loading]);

  if (isLoadingBooking) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-4 w-1/3 mt-2" />
        </CardHeader>
        <CardContent>
           <Skeleton className="h-5 w-3/4 mb-3" />
           <Skeleton className="h-4 w-1/2 mb-2" />
           <Skeleton className="h-4 w-1/2 mb-2" />
           <div className="flex justify-end gap-2 mt-4">
             <Skeleton className="h-10 w-24" />
             <Skeleton className="h-10 w-32" />
           </div>
        </CardContent>
      </Card>
    )
  }
  
  if (!nextBooking) {
    return (
      <Card className="bg-gradient-to-r from-primary/10 to-transparent">
        <CardHeader>
          <CardTitle className="text-xl">Keine bevorstehenden Termine</CardTitle>
          <CardDescription>Bereit für dein nächstes Beauty-Erlebnis?</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center text-center">
            <Calendar className="w-12 h-12 mb-4 text-primary" />
            <p className="mb-4 text-muted-foreground">Du hast im Moment keine anstehenden Termine.</p>
            <Button asChild>
                <Link href="/#salons">Jetzt neuen Termin buchen</Link>
            </Button>
        </CardContent>
      </Card>
    );
  }

  const bookingDate = new Date(nextBooking.date.seconds * 1000);
  const dateString = bookingDate.toLocaleDateString('de-DE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });


  return (
    <Card className="bg-gradient-to-r from-primary/10 to-transparent">
      <CardHeader>
        <CardTitle className="text-xl">Ihr nächster Termin</CardTitle>
        <CardDescription>Wir freuen uns auf Sie!</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-3">
                <p className="font-bold text-lg text-foreground">{nextBooking.services.join(', ')} bei {nextBooking.salon}</p>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{dateString}</span>
                </div>
                 <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{nextBooking.time}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Scissors className="w-4 h-4" />
                    <span>{nextBooking.services.join(', ')}</span>
                </div>
            </div>
            <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
                <Button asChild>
                  <Link href="/bookings">Details ansehen</Link>
                </Button>
                <Button variant="outline">Termin verschieben</Button>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

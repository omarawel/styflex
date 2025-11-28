'use client';

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Calendar, ShoppingBag } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { Skeleton } from "../ui/skeleton";

export function StatsCards() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    upcomingBookings: 0,
    totalBookings: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    
    // Upcoming bookings listener
    const upcomingQuery = query(
      collection(db, "bookings"),
      where("userId", "==", user.uid),
      where("date", ">=", new Date())
    );
    const unsubscribeUpcoming = onSnapshot(upcomingQuery, (snapshot) => {
      setStats(prev => ({ ...prev, upcomingBookings: snapshot.size }));
      setLoading(false);
    }, (error) => {
      console.error("Error fetching upcoming bookings stats:", error);
      setLoading(false);
    });

    // Total bookings listener
    const totalQuery = query(collection(db, "bookings"), where("userId", "==", user.uid));
    const unsubscribeTotal = onSnapshot(totalQuery, (snapshot) => {
        setStats(prev => ({ ...prev, totalBookings: snapshot.size }));
        setLoading(false);
    }, (error) => {
        console.error("Error fetching total bookings stats:", error);
        setLoading(false);
    });

    return () => {
        unsubscribeUpcoming();
        unsubscribeTotal();
    };

  }, [user]);

  const statsData = [
    { title: "Anstehende Termine", value: stats.upcomingBookings, icon: <Calendar className="w-6 h-6 text-primary" /> },
    { title: "Gesamte Buchungen", value: stats.totalBookings, icon: <ShoppingBag className="w-6 h-6 text-primary" /> },
  ];
  
  if (loading) {
    return (
        <>
            {[...Array(2)].map((_, i) => (
                 <Card key={i}>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <Skeleton className="h-4 w-2/3" />
                        <Skeleton className="h-6 w-6" />
                    </CardHeader>
                    <CardContent>
                        <Skeleton className="h-8 w-1/3" />
                    </CardContent>
                </Card>
            ))}
        </>
    )
  }

  return (
    <>
      {statsData.map((stat) => (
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

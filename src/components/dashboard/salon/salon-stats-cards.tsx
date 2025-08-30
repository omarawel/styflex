
'use client';

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Calendar, Users, DollarSign, Star } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useEffect, useState } from "react";
import { collection, query, where, getDocs, getCountFromServer } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { startOfDay, endOfDay } from "date-fns";

export function SalonStatsCards() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    todaysBookings: 0,
    totalClients: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user?.salonName) {
        setLoading(false);
        return;
      }
      
      try {
        // 1. Get today's bookings
        const today = new Date();
        const startOfToday = startOfDay(today);
        const endOfToday = endOfDay(today);
        const bookingsQuery = query(
          collection(db, "bookings"),
          where("salonId", "==", user.uid), // Assuming salonId is the user's UID for salons
          where("date", ">=", startOfToday),
          where("date", "<=", endOfToday)
        );
        const bookingsSnapshot = await getCountFromServer(bookingsQuery);
        const todaysBookingsCount = bookingsSnapshot.data().count;

        // 2. Get total unique clients
        const allBookingsQuery = query(collection(db, "bookings"), where("salonId", "==", user.uid));
        const allBookingsSnapshot = await getDocs(allBookingsQuery);
        const uniqueClientIds = new Set(allBookingsSnapshot.docs.map(doc => doc.data().userId));
        const totalClientsCount = uniqueClientIds.size;
        
        setStats({
          todaysBookings: todaysBookingsCount,
          totalClients: totalClientsCount,
        });

      } catch (error) {
        console.error("Failed to fetch salon stats", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user]);
  
  const statsCards = [
    { title: "Heutige Buchungen", value: stats.todaysBookings, icon: <Calendar className="w-6 h-6 text-primary" /> },
    { title: "Gesamte Kunden", value: stats.totalClients, icon: <Users className="w-6 h-6 text-primary" /> },
  ];

  const placeholderCards = [
      { title: "Umsatz (Platzhalter)", value: "€0,00", icon: <DollarSign className="w-6 h-6 text-primary" />, description: "Noch keine Daten" },
      { title: "Bewertung (Platzhalter)", value: "N/A", icon: <Star className="w-6 h-6 text-primary" />, description: "Noch keine Daten" },
  ]


  return (
    <>
      {statsCards.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? '...' : stat.value}</div>
          </CardContent>
        </Card>
      ))}
      {placeholderCards.map((stat) => (
         <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </>
  );
}

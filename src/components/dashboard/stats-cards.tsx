

'use client';

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Calendar, ShoppingBag } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { useEffect, useState } from "react";
import { collection, query, where, getDocs, getCountFromServer } from "firebase/firestore";
import { db } from "@/lib/firebase/config";

export function StatsCards() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    upcomingBookings: 0,
    totalBookings: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        const bookingsRef = collection(db, "bookings");

        // Upcoming bookings
        const upcomingQuery = query(
          bookingsRef,
          where("userId", "==", user.uid),
          where("date", ">=", new Date())
        );
        const upcomingSnapshot = await getCountFromServer(upcomingQuery);
        
        // Total bookings
        const totalQuery = query(bookingsRef, where("userId", "==", user.uid));
        const totalSnapshot = await getCountFromServer(totalQuery);

        setStats({
          upcomingBookings: upcomingSnapshot.data().count,
          totalBookings: totalSnapshot.data().count,
        });

      } catch (error) {
        console.error("Error fetching user stats:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [user]);

  const statsData = [
    { title: "Anstehende Termine", value: stats.upcomingBookings, icon: <Calendar className="w-6 h-6 text-primary" /> },
    { title: "Gesamte Buchungen", value: stats.totalBookings, icon: <ShoppingBag className="w-6 h-6 text-primary" /> },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
      {statsData.map((stat) => (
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
    </div>
  );
}

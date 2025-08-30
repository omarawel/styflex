
'use client';

import { useEffect, useState } from "react";
import { Building, Users, Euro } from "lucide-react";
import { getPublicStats, type PublicStats } from "@/lib/firebase/admin-service";
import { onSnapshot, collection, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase/config";

const StatCard = ({ icon, value, label }: { icon: React.ReactNode, value: number, label: string }) => (
    <div className="bg-card rounded-2xl shadow-md p-6 flex flex-col items-center justify-center text-center border-2 border-primary/20">
        <div className="text-primary mb-3">{icon}</div>
        <p className="text-4xl font-bold text-foreground">{value.toLocaleString('de-DE')}+</p>
        <p className="text-muted-foreground mt-1">{label}</p>
    </div>
);

export function StatsSection() {
    const [stats, setStats] = useState<PublicStats | null>(null);

    useEffect(() => {
        // Initial fetch for server-rendered stats or quick first paint
        getPublicStats().then(setStats);

        // Set up real-time listeners for customers
        const customerQuery = query(collection(db, "users"), where("role", "==", "customer"));
        const unsubscribeCustomers = onSnapshot(customerQuery, (snapshot) => {
            setStats(prev => ({ ...(prev as PublicStats), totalCustomers: snapshot.size }));
        });

        // Set up real-time listeners for salons
        const salonQuery = query(collection(db, "users"), where("role", "==", "salon"), where("approved", "==", true));
        const unsubscribeSalons = onSnapshot(salonQuery, (snapshot) => {
             setStats(prev => ({ ...(prev as PublicStats), totalSalons: snapshot.size }));
        });
        
        // Cleanup listeners on component unmount
        return () => {
            unsubscribeCustomers();
            unsubscribeSalons();
        };

    }, []);

    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <StatCard 
                        icon={<Users className="w-10 h-10" />}
                        value={stats?.totalCustomers ?? 0}
                        label="Zufriedene Kunden"
                    />
                     <StatCard 
                        icon={<Building className="w-10 h-10" />}
                        value={stats?.totalSalons ?? 0}
                        label="Partner-Salons"
                    />
                     <StatCard 
                        icon={<Euro className="w-10 h-10" />}
                        value={stats?.totalRevenue ?? 0}
                        label="Gesamtumsatz (Platzhalter)"
                    />
                </div>
            </div>
        </section>
    );
}

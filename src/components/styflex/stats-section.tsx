'use client';

import { useEffect, useState } from "react";
import { Building, Users, Euro } from "lucide-react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase/config";

const StatCard = ({ icon, value, label }: { icon: React.ReactNode, value: number, label: string }) => (
    <div className="bg-card rounded-2xl shadow-md p-6 flex flex-col items-center justify-center text-center border-2 border-primary/20">
        <div className="text-primary mb-3">{icon}</div>
        <p className="text-4xl font-bold text-foreground">{value.toLocaleString('de-DE')}+</p>
        <p className="text-muted-foreground mt-1">{label}</p>
    </div>
);

export function StatsSection() {
    const [stats, setStats] = useState({ totalCustomers: 0, totalSalons: 0 });

    useEffect(() => {
        const usersRef = collection(db, "users");

        const customersQuery = query(usersRef, where("role", "==", "customer"));
        const unsubCustomers = onSnapshot(customersQuery, (snapshot) => {
            setStats(prev => ({ ...prev, totalCustomers: snapshot.size }));
        });

        const salonsQuery = query(usersRef, where("role", "==", "salon"), where("approved", "==", true));
        const unsubSalons = onSnapshot(salonsQuery, (snapshot) => {
            setStats(prev => ({ ...prev, totalSalons: snapshot.size }));
        });

        return () => {
            unsubCustomers();
            unsubSalons();
        };
    }, []);

    return (
        <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <StatCard 
                        icon={<Users className="w-10 h-10" />}
                        value={stats.totalCustomers}
                        label="Zufriedene Kunden"
                    />
                     <StatCard 
                        icon={<Building className="w-10 h-10" />}
                        value={stats.totalSalons}
                        label="Partner-Salons"
                    />
                     <StatCard 
                        icon={<Euro className="w-10 h-10" />}
                        value={0}
                        label="Gesamtumsatz (Platzhalter)"
                    />
                </div>
            </div>
        </section>
    );
}

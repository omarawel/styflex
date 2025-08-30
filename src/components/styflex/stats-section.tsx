
'use client';

import { useEffect, useState } from "react";
import { Building, Users, Euro } from "lucide-react";
import { getPublicStats, type PublicStats } from "@/lib/firebase/admin-service";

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
        // Fetch stats once on component mount
        getPublicStats().then(setStats).catch(console.error);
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

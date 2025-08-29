
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Users, Building, LineChart, MoreVertical, Settings, Bell, DollarSign, Search, FileDown, MessageSquare, CreditCard, ShoppingBag, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { AdminHeader } from "@/components/admin/admin-header";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { getRecentUsers, getPendingSalons, approveSalon, rejectSalon, type AdminUser } from "@/lib/firebase/admin-service";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

const recentTransactions = [
    { id: "txn_1", user: "Anna Müller", amount: "€45.00", service: "Klassischer Haarschnitt", date: "2024-07-28", status: "Completed" },
    { id: "txn_2", user: "Ben Weber", amount: "€22.50", service: "Produktkauf", date: "2024-07-27", status: "Completed" },
    { id: "txn_3", user: "Glamour Studio", amount: "€49.99", service: "Premium Badge Gebühr", date: "2024-07-26", status: "Completed" },
];

function AdminDashboardPageLoader() {
    return (
        <div className="p-4 md:p-8 space-y-8">
            <AdminHeader />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                    <Card key={i}>
                        <CardHeader className="flex flex-row items-center justify-between pb-2">
                            <Skeleton className="h-4 w-2/3" />
                            <Skeleton className="h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <Skeleton className="h-8 w-1/3" />
                            <Skeleton className="h-3 w-1/2 mt-2" />
                        </CardContent>
                    </Card>
                ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <Skeleton className="h-6 w-1/2" />
                        <Skeleton className="h-4 w-3/4" />
                    </CardHeader>
                    <CardContent>
                        <Skeleton className="h-10 w-full" />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <Skeleton className="h-6 w-1/2" />
                        <Skeleton className="h-4 w-3/4" />
                    </CardHeader>
                    <CardContent>
                        <Skeleton className="h-10 w-full" />
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

export default function AdminDashboardPage() {
    const [recentUsers, setRecentUsers] = useState<AdminUser[]>([]);
    const [pendingSalons, setPendingSalons] = useState<AdminUser[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    const fetchData = async () => {
        try {
            setLoading(true);
            const [users, salons] = await Promise.all([
                getRecentUsers(3),
                getPendingSalons()
            ]);
            setRecentUsers(users);
            setPendingSalons(salons);
        } catch (error) {
            console.error("Failed to fetch admin data:", error);
            toast({ title: "Fehler", description: "Daten konnten nicht geladen werden.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);
    
    const handleApproveSalon = async (uid: string) => {
        try {
            await approveSalon(uid);
            toast({ title: "Erfolg", description: "Salon wurde genehmigt." });
            fetchData(); // Refresh data
        } catch (error) {
            toast({ title: "Fehler", description: "Salon konnte nicht genehmigt werden.", variant: "destructive" });
        }
    }

    const handleRejectSalon = async (uid: string) => {
        try {
            await rejectSalon(uid);
            toast({ title: "Erfolg", description: "Salon wurde abgelehnt." });
            fetchData(); // Refresh data
        } catch (error) {
            toast({ title: "Fehler", description: "Salon konnte nicht abgelehnt werden.", variant: "destructive" });
        }
    }
    
    if (loading) {
        return <AdminDashboardPageLoader />;
    }


  return (
    <div className="p-4 md:p-8 space-y-8">
      <AdminHeader />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Gesamte Benutzer</CardTitle>
                <Users className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">1.245</div>
                <p className="text-xs text-muted-foreground">+50 in der letzten Woche</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Aktive Salons</CardTitle>
                <Building className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">89</div>
                <p className="text-xs text-muted-foreground">+5 in diesem Monat</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Umsatz (Dieser Monat)</CardTitle>
                <LineChart className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">€ 8.123,45</div>
                <p className="text-xs text-muted-foreground">Ziel: € 10.000</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Ausstehende Genehmigungen</CardTitle>
                <Bell className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{pendingSalons.length}</div>
                <p className="text-xs text-muted-foreground">Salons warten auf Freischaltung</p>
            </CardContent>
        </Card>
      </div>
      
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Search className="w-5 h-5" />
                    Benutzer & Salons verwalten
                </CardTitle>
                <CardDescription>Suchen und verwalten Sie alle Benutzer auf der Plattform.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="flex gap-2">
                    <Input placeholder="Nach Name, E-Mail oder Rolle suchen..." />
                    <Button>Suchen</Button>
                </div>
            </CardContent>
          </Card>
           <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <FileDown className="w-5 h-5" />
                        Finanzberichte
                    </CardTitle>
                    <CardDescription>Generieren Sie monatliche oder jährliche Berichte.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button className="w-full">Monatsbericht herunterladen</Button>
                </CardContent>
            </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <CreditCard className="w-5 h-5" />
                        NFC-Karten verwalten
                    </CardTitle>
                    <CardDescription>Erstellen und verwalten Sie NFC-Karten für Salons.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild className="w-full">
                        <Link href="/admin/nfc-cards">Zu den NFC-Karten</Link>
                    </Button>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ShoppingBag className="w-5 h-5" />
                        Shop-Produkte verwalten
                    </CardTitle>
                    <CardDescription>Verwalten Sie die Produkte im "Beauty Essentials" Shop.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild className="w-full">
                        <Link href="/admin/products">Zu den Produkten</Link>
                    </Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ImageIcon className="w-5 h-5" />
                        Homepage-Bilder
                    </CardTitle>
                    <CardDescription>Verwalten Sie die Bilder auf der Startseite.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild className="w-full">
                        <Link href="/admin/homepage-images">Bilder verwalten</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>


       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Plattform-Einstellungen
            </CardTitle>
            <CardDescription>Verwalten Sie globale Einstellungen und Ankündigungen.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between space-x-2 p-4 border rounded-lg">
                <Label htmlFor="maintenance-mode" className="flex flex-col space-y-1">
                    <span>Wartungsmodus</span>
                    <span className="font-normal leading-snug text-muted-foreground">
                        Schaltet die Seite für Benutzer vorübergehend ab.
                    </span>
                </Label>
                <Switch id="maintenance-mode" />
            </div>
             <div className="space-y-2">
              <Label htmlFor="announcement">Globale Ankündigung (optional)</Label>
              <Input id="announcement" placeholder="z.B. Geplante Wartung am Sonntag um 2 Uhr." />
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">Einstellungen speichern</Button>
          </CardFooter>
        </Card>

        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Ausstehende Salon-Genehmigungen</CardTitle>
                <CardDescription>Diese Salons warten auf ihre Freischaltung.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Salon Name</TableHead>
                            <TableHead>E-Mail</TableHead>
                            <TableHead className="text-right">Aktion</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {pendingSalons.map(salon => (
                            <TableRow key={salon.uid}>
                                <TableCell className="font-medium">{salon.salonName || salon.email}</TableCell>
                                <TableCell>{salon.email}</TableCell>
                                <TableCell className="text-right space-x-2">
                                    <Button size="sm" variant="outline" onClick={() => handleRejectSalon(salon.uid)}>Ablehnen</Button>
                                    <Button size="sm" onClick={() => handleApproveSalon(salon.uid)}>Genehmigen</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                         {pendingSalons.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={3} className="text-center text-muted-foreground">
                                    Keine ausstehenden Genehmigungen.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
            <CardHeader>
                <CardTitle>Zuletzt registrierte Benutzer</CardTitle>
                <CardDescription>Die neuesten Benutzer und Salons auf der Plattform.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Rolle</TableHead>
                            <TableHead>Registriert am</TableHead>
                             <TableHead className="text-right">Aktionen</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {recentUsers.map(user => (
                            <TableRow key={user.uid}>
                                <TableCell>
                                    <div className="font-medium">{user.salonName || user.name || 'N/A'}</div>
                                    <div className="text-sm text-muted-foreground">{user.email}</div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant={user.role === 'salon' ? 'secondary' : 'outline'}>{user.role}</Badge>
                                </TableCell>
                                <TableCell>{user.createdAt ? new Date(user.createdAt.seconds * 1000).toLocaleDateString('de-DE') : 'N/A'}</TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button size="icon" variant="ghost">
                                                <MoreVertical className="w-4 h-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuItem>Profil ansehen</DropdownMenuItem>
                                            <DropdownMenuItem>Benutzer sperren</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                 <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Letzte Transaktionen
                </CardTitle>
                <CardDescription>Eine Übersicht der letzten finanziellen Aktivitäten.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Benutzer</TableHead>
                            <TableHead>Betrag</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {recentTransactions.map(txn => (
                            <TableRow key={txn.id}>
                                <TableCell>
                                    <div className="font-medium">{txn.user}</div>
                                    <div className="text-sm text-muted-foreground">{txn.service}</div>
                                </TableCell>
                                <TableCell>{txn.amount}</TableCell>
                                <TableCell>
                                    <Badge variant={txn.status === 'Completed' ? 'default' : 'destructive'} 
                                        className={txn.status === 'Completed' ? 'bg-green-600' : ''}>
                                        {txn.status}
                                    </Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>

       <div className="grid grid-cols-1">
            <Card>
                 <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <MessageSquare className="w-5 h-5" />
                        Support & Tickets
                    </CardTitle>
                    <CardDescription>Offene Anfragen von Benutzern und Salons.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="border-2 border-dashed rounded-lg h-48 flex items-center justify-center">
                        <p className="text-muted-foreground text-center">Derzeit keine offenen Support-Tickets.</p>
                     </div>
                </CardContent>
            </Card>
       </div>

    </div>
  );
}

    
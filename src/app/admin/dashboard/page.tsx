'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Users, Building, LineChart, MoreVertical, Settings as SettingsIcon, Bell, DollarSign, Search, FileDown, MessageSquare, CreditCard, ShoppingBag, Image as ImageIcon, Share2, Star, CheckCircle, TestTube2, KeyRound, Loader2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { AdminHeader } from "@/components/admin/admin-header";
import Link from "next/link";
import React, { useEffect, useState, useRef } from "react";
import { approveSalon, rejectSalon, toggleUserDisabledStatus, type AdminUser } from "@/lib/firebase/admin-service";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { getFeatureRequests, updateFeatureRequestStatus, type FeatureRequest } from "@/lib/firebase/feature-request-service";
import { collection, onSnapshot, query, where, orderBy, limit } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { getSettings, updateSettings } from "@/lib/firebase/settings-service";
import { uploadImage } from "@/lib/firebase/storage-service";
import Image from "next/image";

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
    const [pendingProfiles, setPendingProfiles] = useState<any[]>([]);
    const [totalUsers, setTotalUsers] = useState(0);
    const [activeSalons, setActiveSalons] = useState(0);
    const [contactMessages, setContactMessages] = useState<any[]>([]);
    const [featureRequests, setFeatureRequests] = useState<FeatureRequest[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    const [maintenanceMode, setMaintenanceMode] = useState(false);
    const [announcement, setAnnouncement] = useState('');
    const [faviconUrl, setFaviconUrl] = useState('');
    const [isSavingSettings, setIsSavingSettings] = useState(false);
    const [isUploadingFavicon, setIsUploadingFavicon] = useState(false);
    const faviconInputRef = useRef<HTMLInputElement>(null);


    useEffect(() => {
        const listeners: (() => void)[] = [];
        
        const setupListener = (q: any, setter: React.Dispatch<React.SetStateAction<any>>, processor: Function) => {
            const unsubscribe = onSnapshot(q, (snapshot) => {
                const data = snapshot.docs.map(doc => processor(doc));
                setter(data);
                setLoading(false);
            }, (error) => {
                console.error("Failed to fetch data:", error);
                toast({ title: "Fehler", description: "Daten konnten nicht geladen werden.", variant: "destructive" });
                setLoading(false);
            });
            listeners.push(unsubscribe);
        };

        const setupCountListener = (q: any, setter: React.Dispatch<React.SetStateAction<any>>) => {
             const unsubscribe = onSnapshot(q, (snapshot) => {
                setter(snapshot.size);
                setLoading(false);
            }, (error) => {
                console.error("Failed to fetch count:", error);
                setLoading(false);
            });
            listeners.push(unsubscribe);
        }

        // Recent Users
        const recentUsersQuery = query(collection(db, "users"), orderBy("createdAt", "desc"), limit(3));
        setupListener(recentUsersQuery, setRecentUsers, (doc: any) => ({ ...doc.data(), uid: doc.id }));

        // Pending Salons
        const pendingSalonsQuery = query(collection(db, "users"), where("role", "==", "salon"), where("approved", "==", false));
        setupListener(pendingSalonsQuery, setPendingSalons, (doc: any) => ({ ...doc.data(), uid: doc.id }));

        // Pending Profile Approvals
        const pendingProfilesQuery = query(collection(db, "users"), where("role", "==", "salon"), where("profileStatus", "==", "pending_changes"));
        setupListener(pendingProfilesQuery, setPendingProfiles, (doc: any) => ({ ...doc.data().pendingProfileData, id: doc.id }));

        // Total Users
        const totalUsersQuery = collection(db, "users");
        setupCountListener(totalUsersQuery, setTotalUsers);

        // Active Salons
        const activeSalonsQuery = query(collection(db, "users"), where("role", "==", "salon"), where("approved", "==", true));
        setupCountListener(activeSalonsQuery, setActiveSalons);

        // Contact Messages
        const contactMessagesQuery = query(collection(db, "contactMessages"), orderBy("createdAt", "desc"), limit(50));
        setupListener(contactMessagesQuery, setContactMessages, (doc: any) => ({ ...doc.data(), id: doc.id }));

        // Feature Requests
        const featureRequestsQuery = query(collection(db, "featureRequests"), where("status", "==", "pending"));
        setupListener(featureRequestsQuery, setFeatureRequests, (doc: any) => ({ ...doc.data(), id: doc.id }));
        
        // Settings
        const settingsRef = collection(db, "settings");
        const generalSettingsQuery = query(settingsRef, where("id", "==", "general"));
        const unsubSettings = onSnapshot(generalSettingsQuery, (snapshot) => {
            if (!snapshot.empty) {
                const settingsData = snapshot.docs[0].data();
                setMaintenanceMode(settingsData.maintenanceMode || false);
                setAnnouncement(settingsData.announcement || '');
                setFaviconUrl(settingsData.faviconUrl || '');
            }
        });
        listeners.push(unsubSettings);


        return () => listeners.forEach(unsub => unsub());

    }, [toast]);
    
    const handleApproveSalon = async (uid: string) => {
        try {
            await approveSalon(uid);
            toast({ title: "Erfolg", description: "Salon wurde genehmigt." });
        } catch (error) {
            toast({ title: "Fehler", description: "Salon konnte nicht genehmigt werden.", variant: "destructive" });
        }
    }

    const handleRejectSalon = async (uid: string) => {
        try {
            await rejectSalon(uid);
            toast({ title: "Erfolg", description: "Salon wurde abgelehnt." });
        } catch (error) {
            toast({ title: "Fehler", description: "Salon konnte nicht abgelehnt werden.", variant: "destructive" });
        }
    }
    
    const handleFeatureRequest = async (requestId: string, status: 'approved' | 'rejected') => {
        try {
            await updateFeatureRequestStatus(requestId, status);
            toast({ title: "Erfolg", description: `Anfrage wurde ${status === 'approved' ? 'genehmigt' : 'abgelehnt'}.` });
        } catch (error) {
             toast({ title: "Fehler", description: "Aktion konnte nicht ausgeführt werden.", variant: "destructive" });
        }
    }

    const handleToggleUserStatus = async (user: AdminUser) => {
        try {
            await toggleUserDisabledStatus(user.uid, !!user.disabled);
            toast({ title: "Erfolg", description: `Benutzerstatus wurde aktualisiert.` });
        } catch (error) {
            toast({ title: "Fehler", description: "Aktion konnte nicht ausgeführt werden.", variant: "destructive" });
        }
    }
    
    const handleSaveSettings = async () => {
        setIsSavingSettings(true);
        try {
            await updateSettings({
                maintenanceMode,
                announcement,
                faviconUrl
            });
            toast({
                title: "Gespeichert!",
                description: "Die Plattform-Einstellungen wurden aktualisiert.",
            });
        } catch (error) {
            toast({
                title: "Fehler",
                description: "Einstellungen konnten nicht gespeichert werden.",
                variant: "destructive",
            });
        } finally {
            setIsSavingSettings(false);
        }
    };

    const handleFaviconUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setIsUploadingFavicon(true);
        try {
            // Path: homepage/favicon_timestamp
            const url = await uploadImage(`homepage/favicon_${Date.now()}`, file);
            setFaviconUrl(url);
            // Save immediately as requested
            await updateSettings({ faviconUrl: url });
            toast({ title: "Hochgeladen!", description: "Website Icon wurde aktualisiert." });
        } catch (error: any) {
            console.error("Favicon upload error details:", error);
            // Wir zeigen jetzt die echte Fehlermeldung an, um das Problem zu identifizieren
            toast({ 
                title: "Upload fehlgeschlagen", 
                description: `Ursache: ${error.message || "Unbekannter Fehler. Bitte erneut versuchen."}`, 
                variant: "destructive" 
            });
        } finally {
            setIsUploadingFavicon(false);
        }
    };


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
                <div className="text-2xl font-bold">{totalUsers}</div>
                <p className="text-xs text-muted-foreground">Registrierte Benutzerkonten</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Aktive Salons</CardTitle>
                <Building className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{activeSalons}</div>
                <p className="text-xs text-muted-foreground">Genehmigte Salon-Partner</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Umsatz (Platzhalter)</CardTitle>
                <LineChart className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">€ 0,00</div>
                <p className="text-xs text-muted-foreground">Transaktionsdaten ausstehend</p>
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
                    <Users className="w-5 h-5" />
                    Benutzer &amp; Salons verwalten
                </CardTitle>
                <CardDescription>Suchen und verwalten Sie alle Benutzer auf der Plattform.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild>
                    <Link href="/admin/users">Alle Benutzer anzeigen</Link>
                </Button>
            </CardContent>
          </Card>
           <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5" />
                        Profil-Freigaben
                    </CardTitle>
                    <CardDescription>Überprüfen Sie Salon-Profiländerungen.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild className="w-full">
                        <Link href="/admin/approvals">Zu den Freigaben ({pendingProfiles.length})</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <CreditCard className="w-5 h-5" />
                        NFC-Bestellungen
                    </CardTitle>
                    <CardDescription>Sehen Sie sich die NFC-Karten-Bestellungen an.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild className="w-full">
                        <Link href="/admin/nfc-orders">Zu den Bestellungen</Link>
                    </Button>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ShoppingBag className="w-5 h-5" />
                        Shop-Produkte
                    </CardTitle>
                    <CardDescription>Verwalten Sie die Produkte im Shop.</CardDescription>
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
                    <CardDescription>Verwalten Sie die Startseitenbilder.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild className="w-full">
                        <Link href="/admin/homepage-images">Bilder verwalten</Link>
                    </Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Share2 className="w-5 h-5" />
                        Social Media
                    </CardTitle>
                    <CardDescription>Verwalten Sie Ihre Social-Media-Links.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild className="w-full">
                        <Link href="/admin/social-media">Links verwalten</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card>
                 <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <TestTube2 className="w-5 h-5" />
                        Mock Salons
                    </CardTitle>
                    <CardDescription>Verwalten und importieren Sie Demo-Salons.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild className="w-full">
                        <Link href="/admin/mock-salons">Mock-Salons verwalten</Link>
                    </Button>
                </CardContent>
            </Card>
            <Card>
                 <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <TestTube2 className="w-5 h-5" />
                        Mock Produkte
                    </CardTitle>
                    <CardDescription>Verwalten und importieren Sie Demo-Produkte.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild className="w-full">
                        <Link href="/admin/mock-products">Mock-Produkte verwalten</Link>
                    </Button>
                </CardContent>
            </Card>
            <Card>
                 <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <KeyRound className="w-5 h-5" />
                        API-Schlüssel
                    </CardTitle>
                    <CardDescription>Verwalten Sie VAPID- und andere API-Schlüssel.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild className="w-full">
                        <Link href="/admin/keys">Schlüssel verwalten</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>


       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <SettingsIcon className="w-5 h-5" />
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
                <Switch 
                    id="maintenance-mode" 
                    checked={maintenanceMode}
                    onCheckedChange={setMaintenanceMode}
                />
            </div>
             <div className="space-y-2">
              <Label htmlFor="announcement">Globale Ankündigung (optional)</Label>
              <Input 
                id="announcement"
                placeholder="z.B. Geplante Wartung am Sonntag um 2 Uhr."
                value={announcement}
                onChange={(e) => setAnnouncement(e.target.value)}
              />
            </div>

            {/* FAVICON SECTION */}
            <div className="space-y-4 pt-4 border-t">
                <Label>Website Icon (Favicon)</Label>
                <div className="flex items-center gap-4 p-4 border rounded-lg bg-secondary/30">
                    <div className="relative w-12 h-12 rounded-md overflow-hidden bg-background border flex items-center justify-center">
                        {isUploadingFavicon ? (
                            <Loader2 className="w-5 h-5 animate-spin text-primary" />
                        ) : faviconUrl ? (
                            <Image src={faviconUrl} alt="Favicon" width={32} height={32} className="object-contain" />
                        ) : (
                            <ImageIcon className="w-6 h-6 text-muted-foreground" />
                        )}
                    </div>
                    <div className="flex-1">
                        <p className="text-xs text-muted-foreground mb-2">Empfohlen: 32x32 oder 64x64 Pixel (.png oder .ico)</p>
                        <input type="file" ref={faviconInputRef} className="hidden" accept="image/*" onChange={handleFaviconUpload} />
                        <Button variant="outline" size="sm" className="w-full" onClick={() => faviconInputRef.current?.click()} disabled={isUploadingFavicon}>
                            <Upload className="mr-2 h-4 w-4" />
                            Icon hochladen
                        </Button>
                    </div>
                </div>
            </div>

          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={handleSaveSettings} disabled={isSavingSettings}>
              {isSavingSettings ? 'Wird gespeichert...' : 'Einstellungen speichern'}
            </Button>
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
      
       <div className="grid grid-cols-1">
         <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500" />
                    Ausstehende Feature-Anfragen
                </CardTitle>
                <CardDescription>Salons, die auf der Startseite vorgestellt werden möchten.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Salon Name</TableHead>
                            <TableHead>Gewünschte Sektion</TableHead>
                            <TableHead className="text-right">Aktion</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {featureRequests.map(req => (
                            <TableRow key={req.id}>
                                <TableCell className="font-medium">{req.salonName}</TableCell>
                                <TableCell><Badge variant="secondary">{req.section}</Badge></TableCell>
                                <TableCell className="text-right space-x-2">
                                    <Button size="sm" variant="outline" onClick={() => handleFeatureRequest(req.id, 'rejected')}>Ablehnen</Button>
                                    <Button size="sm" onClick={() => handleFeatureRequest(req.id, 'approved')}>Genehmigen</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                         {featureRequests.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={3} className="text-center text-muted-foreground">
                                    Keine ausstehenden Anfragen.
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
                             <TableHead>Status</TableHead>
                            <TableHead className="hidden md:table-cell">Registriert am</TableHead>
                             <TableHead className="text-right">Aktionen</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {recentUsers.map((user: AdminUser) => (
                            <TableRow key={user.uid}>
                                <TableCell>
                                    <div className="font-medium">{user.salonName || user.name || 'N/A'}</div>
                                    <div className="text-sm text-muted-foreground">{user.email}</div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant={user.role === 'salon' ? 'secondary' : 'outline'}>{user.role}</Badge>
                                </TableCell>
                                <TableCell>
                                     <Badge variant={user.disabled ? 'destructive' : 'default'} className={!user.disabled ? 'bg-green-600' : ''}>
                                        {user.disabled ? 'Gesperrt' : 'Aktiv'}
                                     </Badge>
                                </TableCell>
                                <TableCell className="hidden md:table-cell">{user.createdAt ? new Date(user.createdAt).toLocaleDateString('de-DE') : 'N/A'}</TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button size="icon" variant="ghost">
                                                <MoreVertical className="w-4 h-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuItem asChild>
                                                <Link href={`/admin/users/${user.uid}`}>Profil ansehen</Link>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem onClick={() => handleToggleUserStatus(user)} className={user.disabled ? '' : 'text-destructive'}>
                                                {user.disabled ? 'Benutzer entsperren' : 'Benutzer sperren'}
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                         {recentUsers.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center text-muted-foreground">
                                    Noch keine Benutzer registriert.
                                </TableCell>
                            </TableRow>
                        )}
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
                 <div className="border-2 border-dashed rounded-lg h-48 flex items-center justify-center">
                    <p className="text-muted-foreground text-center">Noch keine Transaktionen vorhanden.</p>
                 </div>
            </CardContent>
        </Card>
      </div>

       <div className="grid grid-cols-1">
            <Card>
                 <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <MessageSquare className="w-5 h-5" />
                        Support &amp; Tickets
                    </CardTitle>
                    <CardDescription>Offene Anfragen von Benutzern und Salons.</CardDescription>
                </CardHeader>
                <CardContent>
                    {contactMessages.length > 0 ? (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>E-Mail</TableHead>
                                    <TableHead>Nachricht</TableHead>
                                    <TableHead className="hidden md:table-cell">Gesendet am</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {contactMessages.map((msg) => (
                                    <TableRow key={msg.id}>
                                        <TableCell className="font-medium">{msg.name}</TableCell>
                                        <TableCell>{msg.email}</TableCell>
                                        <TableCell className="max-w-xs truncate">{msg.message}</TableCell>
                                        <TableCell className="hidden md:table-cell">{msg.createdAt ? new Date(msg.createdAt).toLocaleString('de-DE') : 'N/A'}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    ) : (
                         <div className="border-2 border-dashed rounded-lg h-48 flex items-center justify-center">
                            <p className="text-muted-foreground text-center">Derzeit keine offenen Support-Tickets.</p>
                         </div>
                    )}
                </CardContent>
            </Card>
       </div>

    </div>
  );
}

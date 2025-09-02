
'use client';

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getUserByUid, type AdminUser } from "@/lib/firebase/admin-service";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { ArrowLeft, Star } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { assignSalonToFeatureSection, getFeatureRequestForSalon, removeSalonFromFeatured, type FeatureRequest } from "@/lib/firebase/feature-request-service";
import { useToast } from "@/hooks/use-toast";

function UserDetailPageLoader() {
    return (
        <div className="p-4 md:p-8 space-y-8">
            <Skeleton className="h-10 w-40 mb-8" />
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <Skeleton className="h-20 w-20 rounded-full" />
                        <div className="space-y-2">
                            <Skeleton className="h-8 w-48" />
                            <Skeleton className="h-4 w-64" />
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                     <div className="space-y-2">
                         <Skeleton className="h-4 w-1/4" />
                         <Skeleton className="h-16 w-full" />
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

function DetailItem({ label, value }: { label: string, value: React.ReactNode }) {
    if (!value) return null;
    return (
        <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <div>{value}</div>
        </div>
    )
}

function FeatureManager({ user }: { user: AdminUser }) {
    const [featureRequest, setFeatureRequest] = useState<FeatureRequest | null>(null);
    const [selectedSection, setSelectedSection] = useState("");
    const [loading, setLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const { toast } = useToast();

    const fetchFeatureStatus = async () => {
        setLoading(true);
        const request = await getFeatureRequestForSalon(user.uid);
        setFeatureRequest(request);
        if (request) {
            setSelectedSection(request.section);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchFeatureStatus();
    }, [user.uid]);

    const handleSave = async () => {
        if (!selectedSection) {
            toast({ title: "Fehler", description: "Bitte eine Sektion auswählen.", variant: "destructive" });
            return;
        }
        setIsSaving(true);
        try {
            await assignSalonToFeatureSection(user.uid, user.salonName || user.email, selectedSection);
            toast({ title: "Erfolg", description: "Salon wurde der Sektion zugewiesen." });
            fetchFeatureStatus();
        } catch (error) {
            toast({ title: "Fehler", description: "Zuweisung fehlgeschlagen.", variant: "destructive" });
        } finally {
            setIsSaving(false);
        }
    };

    const handleRemove = async () => {
        if (!featureRequest) return;
        setIsSaving(true);
        try {
            await removeSalonFromFeatured(featureRequest.id);
            toast({ title: "Erfolg", description: "Salon wurde aus der Sektion entfernt." });
            setFeatureRequest(null);
            setSelectedSection("");
        } catch (error) {
            toast({ title: "Fehler", description: "Entfernen fehlgeschlagen.", variant: "destructive" });
        } finally {
            setIsSaving(false);
        }
    };

    if (loading) {
        return <Skeleton className="h-48 w-full" />
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Star className="w-5 h-5" /> Auf Startseite platzieren</CardTitle>
                <CardDescription>Weisen Sie diesen Salon einer prominenten Sektion auf der Startseite zu.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div>
                    <p className="text-sm font-medium text-muted-foreground">Aktueller Status</p>
                    {featureRequest ? (
                        <Badge variant="secondary">Gefeatured in: {featureRequest.section}</Badge>
                    ) : (
                        <Badge variant="outline">Nicht gefeatured</Badge>
                    )}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="section">Sektion auswählen</Label>
                    <Select value={selectedSection} onValueChange={setSelectedSection}>
                        <SelectTrigger id="section">
                            <SelectValue placeholder="Wählen Sie eine Sektion..." />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="featured_salons">Unsere Top Salons</SelectItem>
                            <SelectItem value="new_on_styflex">Neu bei Styflex</SelectItem>
                            <SelectItem value="trending">Trending</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
                {featureRequest && (
                    <Button variant="destructive" onClick={handleRemove} disabled={isSaving}>Entfernen</Button>
                )}
                <Button onClick={handleSave} disabled={isSaving}>
                    {isSaving ? "Wird gespeichert..." : "Speichern"}
                </Button>
            </CardFooter>
        </Card>
    );
}


export default function UserDetailPage() {
    const params = useParams();
    const router = useRouter();
    const uid = params.uid as string;
    const [user, setUser] = useState<AdminUser | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (uid) {
            getUserByUid(uid)
                .then(setUser)
                .catch(console.error)
                .finally(() => setLoading(false));
        }
    }, [uid]);

    if (loading) {
        return <UserDetailPageLoader />;
    }

    if (!user) {
        return (
            <div className="p-4 md:p-8 text-center">
                <p>Benutzer nicht gefunden.</p>
                <Button onClick={() => router.back()} className="mt-4">Zurück</Button>
            </div>
        )
    }

    const displayName = user.salonName || user.name || 'N/A';
    
    let profilePicture: string;
    if (user.profilePictureUrl) {
        profilePicture = user.profilePictureUrl;
    } else if (user.role === 'salon') {
        profilePicture = "https://placehold.co/80x80";
    } else {
        profilePicture = `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=random`;
    }


    return (
        <div className="p-4 md:p-8 space-y-8">
            <Button variant="outline" onClick={() => router.back()} className="mb-8">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Zurück zur Übersicht
            </Button>
            <Card>
                <CardHeader>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <Image src={profilePicture} alt={`Profilbild von ${displayName}`} width={80} height={80} className="rounded-full border-2 border-primary" />
                        <div>
                            <CardTitle className="text-3xl">{displayName}</CardTitle>
                            <CardDescription>{user.email}</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4 border rounded-lg">
                        <DetailItem label="Rolle" value={<Badge variant={user.role === 'salon' ? 'secondary' : 'outline'}>{user.role}</Badge>} />
                        <DetailItem label="Status" value={
                             <Badge variant={user.disabled ? 'destructive' : 'default'} className={!user.disabled ? 'bg-green-600' : ''}>
                                {user.disabled ? 'Gesperrt' : 'Aktiv'}
                             </Badge>
                        }/>
                         <DetailItem label="Registriert am" value={user.createdAt ? new Date(user.createdAt).toLocaleString('de-DE') : 'N/A'}/>
                         <DetailItem label="Onboarding" value={user.onboardingCompleted ? 'Abgeschlossen' : 'Ausstehend'}/>
                    </div>
                    {user.role === 'salon' && (
                         <div className="p-4 border rounded-lg space-y-4">
                             <h3 className="font-semibold text-lg">Salon-Details</h3>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <DetailItem label="Adresse" value={user.address} />
                                <DetailItem label="Telefon" value={user.phone} />
                                <DetailItem label="Webseite" value={user.website} />
                                <DetailItem label="Genehmigungsstatus" value={
                                    <Badge variant={user.approved ? 'default' : 'destructive'} className={user.approved ? 'bg-green-600' : ''}>
                                        {user.approved ? 'Genehmigt' : 'Ausstehend'}
                                    </Badge>
                                }/>
                                 <DetailItem label="Profil-Änderungen" value={
                                     <Badge variant={user.profileStatus === 'pending_changes' ? 'outline' : 'secondary'}>
                                        {user.profileStatus}
                                     </Badge>
                                 } />
                                <DetailItem label="Spezialgebiete" value={user.specialties} />
                             </div>
                              <DetailItem label="Beschreibung" value={user.description} />
                               {user.galleryImageUrls && user.galleryImageUrls.length > 0 && (
                                    <div>
                                        <h4 className="font-semibold text-sm mb-2">Galerie</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {user.galleryImageUrls.map((url, index) => (
                                                 <Image
                                                    key={index}
                                                    src={url}
                                                    alt={`Galeriebild ${index + 1}`}
                                                    width={100}
                                                    height={75}
                                                    className="rounded-lg object-cover aspect-[4/3]"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                )}
                         </div>
                    )}
                </CardContent>
            </Card>

            {user.role === 'salon' && <FeatureManager user={user} />}
        </div>
    )
}

'use client';

import React, { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { setProfileStatus } from "@/lib/firebase/admin-service";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase/config";

interface SalonProfile {
    id: string;
    salonName: string;
    email: string;
    // These fields come from the pendingProfileData object
    profilePictureUrl?: string;
    galleryImageUrls?: string[];
    specialties?: string;
    description?: string;
}

function ApprovalsPageLoader() {
    return (
        <div className="p-4 md:p-8 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <Skeleton className="h-8 w-64 mb-2" />
                    <Skeleton className="h-4 w-96" />
                </div>
                <Skeleton className="h-10 w-40" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(3)].map((_, i) => (
                    <Card key={i}>
                        <CardHeader>
                            <Skeleton className="h-6 w-1/2" />
                            <Skeleton className="h-4 w-3/4" />
                        </CardHeader>
                        <CardContent>
                            <Skeleton className="h-48 w-full rounded-lg" />
                        </CardContent>
                        <CardFooter>
                            <Skeleton className="h-10 w-20" />
                            <Skeleton className="h-10 w-24 ml-2" />
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}

export default function AdminApprovalsPage() {
    const [profiles, setProfiles] = useState<SalonProfile[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const q = query(collection(db, "users"), where("role", "==", "salon"), where("profileStatus", "==", "pending_changes"));
        
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const pendingProfiles = snapshot.docs.map(doc => {
                const data = doc.data();
                return { 
                    id: doc.id,
                    salonName: data.salonName,
                    email: data.email,
                    ...data.pendingProfileData
                };
            });
            setProfiles(pendingProfiles);
            setLoading(false);
        }, (error) => {
            toast({ title: "Fehler", description: "Profile konnten nicht geladen werden.", variant: "destructive" });
            setLoading(false);
        });

        return () => unsubscribe();
    }, [toast]);

    const handleApproval = async (uid: string, status: 'approved' | 'rejected') => {
        try {
            await setProfileStatus(uid, status);
            toast({ title: "Erfolg", description: `Profil wurde ${status === 'approved' ? 'genehmigt' : 'abgelehnt'}.` });
        } catch (error) {
            toast({ title: "Fehler", description: "Aktion konnte nicht ausgeführt werden.", variant: "destructive" });
        }
    };

    if (loading) {
        return <ApprovalsPageLoader />;
    }

    return (
        <div className="p-4 md:p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Profil-Freigaben</h1>
                    <p className="text-muted-foreground">Überprüfen und genehmigen Sie hier die Profiländerungen von Salons.</p>
                </div>
                <Button asChild variant="outline">
                    <Link href="/admin/dashboard">Zurück zum Dashboard</Link>
                </Button>
            </div>
            {profiles.length === 0 ? (
                 <Card>
                    <CardContent className="p-16 text-center text-muted-foreground">
                        <p>Keine ausstehenden Profil-Freigaben.</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {profiles.map(profile => (
                        <Card key={profile.id} className="flex flex-col">
                            <CardHeader>
                                <CardTitle>{profile.salonName}</CardTitle>
                                <CardDescription>{profile.email}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow space-y-4">
                                <div>
                                    <h4 className="font-semibold text-sm mb-2">Profilbild</h4>
                                    <Image
                                        src={profile.profilePictureUrl || "https://placehold.co/400x300"}
                                        alt="Profilbild"
                                        width={400}
                                        height={300}
                                        className="rounded-lg object-cover aspect-[4/3]"
                                    />
                                </div>
                                {profile.galleryImageUrls && profile.galleryImageUrls.length > 0 && (
                                    <div>
                                        <h4 className="font-semibold text-sm mb-2">Galerie</h4>
                                        <div className="grid grid-cols-2 gap-2">
                                            {profile.galleryImageUrls.map((url, index) => (
                                                 <Image
                                                    key={index}
                                                    src={url}
                                                    alt={`Galeriebild ${index + 1}`}
                                                    width={200}
                                                    height={150}
                                                    className="rounded-lg object-cover aspect-[4/3]"
                                                />
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {profile.specialties && (
                                    <div>
                                        <h4 className="font-semibold text-sm mb-1">Spezialgebiete</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {profile.specialties.split(',').map(s => <Badge key={s} variant="secondary">{s.trim()}</Badge>)}
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                            <CardFooter className="flex justify-end gap-2">
                                <Button variant="outline" size="icon" onClick={() => handleApproval(profile.id, 'rejected')}>
                                    <X className="w-4 h-4" />
                                </Button>
                                <Button onClick={() => handleApproval(profile.id, 'approved')}>
                                    <Check className="w-4 h-4 mr-2" />
                                    Genehmigen
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}

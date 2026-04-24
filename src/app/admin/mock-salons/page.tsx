
'use client';

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, UploadCloud } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { mockSalons } from "@/lib/mock-data";
import { saveMockSalonsToDb } from "@/lib/firebase/admin-service";

export default function AdminMockSalonsPage() {
    const { toast } = useToast();
    const [isSaving, setIsSaving] = useState(false);

    const handleSaveToDb = async () => {
        setIsSaving(true);
        try {
            const result = await saveMockSalonsToDb();
            toast({
                title: "Erfolg!",
                description: `${result.saved} Salons wurden gespeichert. ${result.skipped} wurden übersprungen, da sie bereits existieren.`
            });
        } catch (error) {
            toast({
                title: "Fehler beim Speichern",
                description: "Ein Fehler ist beim Speichern der Mock-Salons aufgetreten.",
                variant: "destructive"
            });
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="p-4 md:p-8">
            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div>
                            <CardTitle>Mock Salons verwalten</CardTitle>
                            <CardDescription>Dies sind die Demo-Salons, die auf der Startseite angezeigt werden. Sie können sie in Ihre Datenbank importieren.</CardDescription>
                        </div>
                        <Button onClick={handleSaveToDb} disabled={isSaving}>
                            <UploadCloud className="mr-2 h-4 w-4" />
                            {isSaving ? "Wird gespeichert..." : "Alle in die Datenbank speichern"}
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Salon</TableHead>
                                <TableHead className="hidden md:table-cell">Adresse</TableHead>
                                <TableHead>Bewertung</TableHead>
                                <TableHead className="hidden lg:table-cell">Besonderheiten</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockSalons.map((salon) => (
                                <TableRow key={salon.uid}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Image 
                                                src={salon.profilePictureUrl || 'https://placehold.co/100x100'} 
                                                alt={salon.salonName} 
                                                width={40} 
                                                height={40} 
                                                className="rounded-md object-cover" 
                                            />
                                            <div>
                                                <div className="font-medium">{salon.salonName}</div>
                                                <div className="text-sm text-muted-foreground">{salon.email}</div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">{salon.address}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1">
                                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                            {salon.averageRating?.toFixed(1)} ({salon.reviewCount})
                                        </div>
                                    </TableCell>
                                    <TableCell className="hidden lg:table-cell">
                                        {salon.specialties?.split(',').map(s => <Badge key={s} variant="secondary">{s.trim()}</Badge>)}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
                 <CardFooter>
                    <p className="text-xs text-muted-foreground">
                        Hinweis: Beim Speichern in die Datenbank werden nur Salons hinzugefügt, deren ID noch nicht in der 'users'-Collection vorhanden ist.
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}

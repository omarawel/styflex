
'use client';

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, UploadCloud } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { mockProducts } from "@/lib/mock-data";
import { saveMockProductsToDb } from "@/lib/firebase/admin-service";

export default function AdminMockProductsPage() {
    const { toast } = useToast();
    const [isSaving, setIsSaving] = useState(false);

    const handleSaveToDb = async () => {
        setIsSaving(true);
        try {
            const result = await saveMockProductsToDb();
            toast({
                title: "Erfolg!",
                description: `${result.saved} Produkte wurden gespeichert. ${result.skipped} wurden übersprungen, da sie bereits existieren.`
            });
        } catch (error) {
            toast({
                title: "Fehler beim Speichern",
                description: "Ein Fehler ist beim Speichern der Mock-Produkte aufgetreten.",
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
                            <CardTitle>Mock Produkte verwalten</CardTitle>
                            <CardDescription>Dies sind Demo-Produkte. Sie können sie in Ihre Datenbank importieren, um den Shop zu füllen.</CardDescription>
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
                                <TableHead>Produkt</TableHead>
                                <TableHead className="hidden sm:table-cell">Marke</TableHead>
                                <TableHead>Preis</TableHead>
                                <TableHead className="hidden md:table-cell">Lager</TableHead>
                                <TableHead className="hidden md:table-cell">Bewertung</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockProducts.map((product) => (
                                <TableRow key={product.name}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Image 
                                                src={product.imgSrc || 'https://placehold.co/100x100'} 
                                                alt={product.name} 
                                                width={40} 
                                                height={40} 
                                                className="rounded-md object-contain bg-slate-200" 
                                            />
                                            <span className="font-medium">{product.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="hidden sm:table-cell">{product.brand}</TableCell>
                                    <TableCell>
                                        {product.salePrice ? (
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-destructive font-bold">€{product.salePrice.toFixed(2)}</span>
                                                <span className="text-muted-foreground line-through text-xs">€{product.price.toFixed(2)}</span>
                                            </div>
                                        ) : (
                                            `€${product.price.toFixed(2)}`
                                        )}
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">
                                        <Badge variant={product.stock > 0 ? 'secondary' : 'destructive'}>{product.stock}</Badge>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">
                                        <div className="flex items-center gap-1">
                                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                            {product.rating.toFixed(1)}
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
                 <CardFooter>
                    <p className="text-xs text-muted-foreground">
                        Hinweis: Beim Speichern werden nur Produkte hinzugefügt, deren Name noch nicht in der Datenbank vorhanden ist.
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}

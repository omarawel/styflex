
'use client';

import React, { useState, useRef } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { addProduct } from "@/lib/firebase/product-service";
import { productSchema, type ProductSchemaType } from "@/lib/types/product";
import { Upload, Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { uploadImage } from "@/lib/firebase/storage-service";

export default function NewProductPage() {
    const { toast } = useToast();
    const router = useRouter();
    const [isSaving, setIsSaving] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const form = useForm<ProductSchemaType>({
        resolver: zodResolver(productSchema),
        defaultValues: {
            name: '',
            brand: '',
            price: 0,
            salePrice: undefined,
            stock: 0,
            rating: 4.5,
            description: '',
            imgSrc: '',
        }
    });

    const imgSrcValue = form.watch('imgSrc');

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setIsUploading(true);
            try {
                // Temporary folder for products
                const fileName = `products/${Date.now()}_${file.name}`;
                const url = await uploadImage(fileName, file);
                form.setValue('imgSrc', url, { shouldValidate: true });
                toast({ title: "Hochgeladen", description: "Produktbild wurde erfolgreich hochgeladen." });
            } catch (error) {
                toast({ title: "Fehler", description: "Bild-Upload fehlgeschlagen.", variant: "destructive" });
            } finally {
                setIsUploading(false);
            }
        }
    };

    const onSubmit = async (data: ProductSchemaType) => {
        setIsSaving(true);
        try {
            await addProduct(data);
            toast({ title: "Erfolg", description: "Neues Produkt wurde hinzugefügt." });
            router.push('/admin/products');
        } catch (error: any) {
            toast({ 
                title: "Fehler", 
                description: error.message || "Aktion konnte nicht ausgeführt werden.", 
                variant: "destructive" 
            });
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="p-4 md:p-8">
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>Neues Produkt hinzufügen</CardTitle>
                    <CardDescription>
                        Füllen Sie die Details für das neue Produkt aus.
                    </CardDescription>
                </CardHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <CardContent className="space-y-4">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="z.B. Wella Shampoo" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="brand"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Marke</FormLabel>
                                        <FormControl>
                                            <Input placeholder="z.B. Wella" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="price"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Preis (€)</FormLabel>
                                            <FormControl>
                                                <Input type="number" step="0.01" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="salePrice"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Sonderpreis (€)</FormLabel>
                                            <FormControl>
                                                <Input type="number" step="0.01" placeholder="Optional" {...field} value={field.value ?? ''} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <FormField
                                control={form.control}
                                name="stock"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Lagerbestand</FormLabel>
                                        <FormControl>
                                            <Input type="number" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="space-y-2">
                                <Label>Bild</Label>
                                <div className="flex items-center gap-4 p-2 border rounded-md">
                                    <div className="relative h-20 w-20 flex-shrink-0 bg-muted rounded-md flex items-center justify-center overflow-hidden">
                                        {isUploading ? (
                                            <Loader2 className="w-6 h-6 animate-spin text-primary" />
                                        ) : imgSrcValue ? (
                                            <Image 
                                                src={imgSrcValue} 
                                                alt="Produktvorschau" 
                                                fill
                                                className="object-contain"
                                            />
                                        ) : (
                                            <Upload className="w-6 h-6 text-muted-foreground" />
                                        )}
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <FormField
                                            control={form.control}
                                            name="imgSrc"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-xs">Bild-URL</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="https://..." {...field} value={field.value ?? ''} disabled={isUploading} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                                        <Button type="button" variant="outline" size="sm" className="w-full" onClick={() => fileInputRef.current?.click()} disabled={isUploading}>
                                            <Upload className="mr-2 h-4 w-4" />
                                            Datei hochladen
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end gap-2">
                            <Button type="button" variant="ghost" asChild disabled={isSaving || isUploading}>
                               <Link href="/admin/products">Abbrechen</Link>
                            </Button>
                            <Button type="submit" disabled={isSaving || isUploading}>
                                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Produkt erstellen
                            </Button>
                        </CardFooter>
                    </form>
                </Form>
            </Card>
        </div>
    );
}

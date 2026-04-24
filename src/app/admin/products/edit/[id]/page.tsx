'use client';

import React, { useState, useRef, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { getDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { updateProduct } from "@/lib/firebase/product-service";
import { productSchema, type Product, type ProductSchemaType } from "@/lib/types/product";
import { Upload } from "lucide-react";
import Image from "next/image";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";

function EditProductPageLoader() {
    return (
        <div className="p-4 md:p-8">
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <Skeleton className="h-8 w-1/2" />
                    <Skeleton className="h-4 w-3/4 mt-2" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <div className="grid grid-cols-2 gap-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-24 w-full" />
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                    <Skeleton className="h-10 w-24" />
                    <Skeleton className="h-10 w-24" />
                </CardFooter>
            </Card>
        </div>
    )
}


export default function EditProductPage() {
    const { toast } = useToast();
    const router = useRouter();
    const params = useParams();
    const productId = params.id as string;

    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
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

    useEffect(() => {
        if (!productId) return;

        const fetchProduct = async () => {
            setIsLoading(true);
            try {
                const productDocRef = doc(db, "products", productId);
                const productSnap = await getDoc(productDocRef);
                if (productSnap.exists()) {
                    form.reset(productSnap.data() as ProductSchemaType);
                } else {
                    toast({ title: "Fehler", description: "Produkt nicht gefunden.", variant: "destructive" });
                    router.push("/admin/products");
                }
            } catch (error) {
                 toast({ title: "Fehler", description: "Produkt konnte nicht geladen werden.", variant: "destructive" });
            } finally {
                setIsLoading(false);
            }
        };

        fetchProduct();
    }, [productId, router, toast, form]);


    const imgSrcValue = form.watch('imgSrc');

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const result = e.target?.result as string;
                form.setValue('imgSrc', result, { shouldValidate: true });
            };
            reader.readAsDataURL(file);
        }
    };

    const onSubmit = async (data: ProductSchemaType) => {
        setIsSaving(true);
        try {
            await updateProduct(productId, data);
            toast({ title: "Erfolg", description: "Produkt wurde aktualisiert." });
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

    if (isLoading) {
        return <EditProductPageLoader />
    }

    return (
        <div className="p-4 md:p-8">
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>Produkt bearbeiten</CardTitle>
                    <CardDescription>
                        Aktualisieren Sie die Details für dieses Produkt.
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
                                    <div className="relative h-20 w-20 flex-shrink-0">
                                        <Image 
                                            src={imgSrcValue || 'https://placehold.co/100x100'} 
                                            alt="Produktvorschau" 
                                            fill
                                            className="rounded-md object-contain"
                                        />
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <FormField
                                            control={form.control}
                                            name="imgSrc"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel className="text-xs">Bild-URL</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="https://..." {...field} value={field.value ?? ''} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                                        <Button type="button" variant="outline" size="sm" className="w-full" onClick={() => fileInputRef.current?.click()}>
                                            <Upload className="mr-2 h-4 w-4" />
                                            Oder Datei hochladen
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end gap-2">
                            <Button type="button" variant="ghost" asChild>
                               <Link href="/admin/products">Abbrechen</Link>
                            </Button>
                            <Button type="submit" disabled={isSaving}>
                                {isSaving ? "Wird gespeichert..." : "Änderungen speichern"}
                            </Button>
                        </CardFooter>
                    </form>
                </Form>
            </Card>
        </div>
    );
}

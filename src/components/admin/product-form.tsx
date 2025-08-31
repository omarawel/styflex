
'use client';

import React, { useEffect, useState, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { addProduct, updateProduct } from "@/lib/firebase/product-service";
import { productSchema, type Product, type ProductSchemaType } from "@/lib/types/product";
import { Upload } from "lucide-react";
import Image from "next/image";

interface ProductFormProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    product: Product | null;
    onSuccess: () => void;
}

export function ProductForm({ isOpen, setIsOpen, product, onSuccess }: ProductFormProps) {
    const { toast } = useToast();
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

    const imgSrcValue = form.watch('imgSrc');

    useEffect(() => {
        if (product) {
            form.reset({
                name: product.name,
                brand: product.brand,
                price: product.price,
                salePrice: product.salePrice,
                stock: product.stock,
                rating: product.rating,
                description: product.description || '',
                imgSrc: product.imgSrc || '',
            });
        } else {
            form.reset({
                 name: '', brand: '', price: 0, salePrice: undefined, stock: 0, rating: 4.5, description: '', imgSrc: ''
            });
        }
    }, [product, form, isOpen]);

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
            if (product) {
                await updateProduct(product.id, data);
                toast({ title: "Erfolg", description: "Produkt wurde aktualisiert." });
            } else {
                await addProduct(data);
                toast({ title: "Erfolg", description: "Neues Produkt wurde hinzugefügt." });
            }
            onSuccess();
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
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{product ? "Produkt bearbeiten" : "Neues Produkt hinzufügen"}</DialogTitle>
                    <DialogDescription>
                        {product ? "Ändern Sie die Details des Produkts." : "Füllen Sie die Details für das neue Produkt aus."}
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
                        
                        <DialogFooter>
                            <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>Abbrechen</Button>
                            <Button type="submit" disabled={isSaving}>
                                {isSaving ? "Wird gespeichert..." : "Speichern"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}

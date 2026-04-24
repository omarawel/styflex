'use client';

import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { getDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { updateSalonService } from "@/lib/firebase/salon-service";
import { serviceSchema, type ServiceSchemaType } from "@/lib/types/salon-service";
import { useAuth } from "@/context/auth-context";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";

function EditServicePageLoader() {
    return (
        <div className="p-4 md:p-8">
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <Skeleton className="h-8 w-1/2" />
                    <Skeleton className="h-4 w-3/4 mt-2" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-24 w-full" />
                    <div className="grid grid-cols-2 gap-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-full" />
                    </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                    <Skeleton className="h-10 w-24" />
                    <Skeleton className="h-10 w-24" />
                </CardFooter>
            </Card>
        </div>
    )
}

export default function EditServicePage() {
    const { user } = useAuth();
    const router = useRouter();
    const params = useParams();
    const serviceId = params.id as string;
    const { toast } = useToast();

    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const form = useForm<ServiceSchemaType>({
        resolver: zodResolver(serviceSchema),
        defaultValues: {
            name: '',
            description: '',
            price: 0,
            duration: 30,
        }
    });

    useEffect(() => {
        if (!serviceId || !user) return;

        const fetchService = async () => {
            setIsLoading(true);
            try {
                const serviceDocRef = doc(db, "users", user.uid, "services", serviceId);
                const serviceSnap = await getDoc(serviceDocRef);
                if (serviceSnap.exists()) {
                    form.reset(serviceSnap.data() as ServiceSchemaType);
                } else {
                    toast({ title: "Fehler", description: "Dienstleistung nicht gefunden.", variant: "destructive" });
                    router.push("/settings");
                }
            } catch (error) {
                toast({ title: "Fehler", description: "Dienstleistung konnte nicht geladen werden.", variant: "destructive" });
            } finally {
                setIsLoading(false);
            }
        };

        fetchService();
    }, [serviceId, user, router, toast, form]);

    const onSubmit = async (data: ServiceSchemaType) => {
        if (!user) return;
        setIsSaving(true);
        try {
            await updateSalonService(user.uid, serviceId, data);
            toast({ title: "Erfolg", description: "Dienstleistung wurde aktualisiert." });
            router.push('/settings');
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
    
    if (isLoading || !user) {
        return <EditServicePageLoader />
    }

    return (
        <div className="p-4 md:p-8">
            <Card className="max-w-2xl mx-auto">
                <CardHeader>
                    <CardTitle>Dienstleistung bearbeiten</CardTitle>
                    <CardDescription>
                        Aktualisieren Sie die Details für diese Dienstleistung.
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
                                        <FormLabel>Name der Dienstleistung</FormLabel>
                                        <FormControl>
                                            <Input placeholder="z.B. Klassischer Haarschnitt" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="description"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Beschreibung</FormLabel>
                                        <FormControl>
                                            <Textarea placeholder="Beschreiben Sie, was diese Dienstleistung beinhaltet." {...field} />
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
                                    name="duration"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Dauer (Minuten)</FormLabel>
                                            <FormControl>
                                                <Input type="number" step="5" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-end gap-2">
                             <Button type="button" variant="ghost" asChild>
                               <Link href="/settings">Abbrechen</Link>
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

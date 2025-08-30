
'use client';

import React, { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { addSalonService, updateSalonService } from "@/lib/firebase/salon-service";
import { serviceSchema, type SalonService, type ServiceSchemaType } from "@/lib/types/salon-service";

interface ServiceFormProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    service: SalonService | null;
    salonId: string;
    onSuccess: () => void;
}

export function ServiceForm({ isOpen, setIsOpen, service, salonId, onSuccess }: ServiceFormProps) {
    const { toast } = useToast();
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
        if (service) {
            form.reset(service);
        } else {
            form.reset({ name: '', description: '', price: 0, duration: 30 });
        }
    }, [service, form, isOpen]);

    const onSubmit = async (data: ServiceSchemaType) => {
        setIsSaving(true);
        try {
            if (service) {
                await updateSalonService(salonId, service.id, data);
                toast({ title: "Erfolg", description: "Dienstleistung wurde aktualisiert." });
            } else {
                await addSalonService(salonId, data);
                toast({ title: "Erfolg", description: "Neue Dienstleistung wurde hinzugefügt." });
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
                    <DialogTitle>{service ? "Dienstleistung bearbeiten" : "Neue Dienstleistung hinzufügen"}</DialogTitle>
                    <DialogDescription>
                        {service ? "Ändern Sie die Details der Dienstleistung." : "Füllen Sie die Details für die neue Dienstleistung aus."}
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Name</FormLabel>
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
                                            <Input type="number" step="0.01" placeholder="z.B. 45" {...field} />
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
                                            <Input type="number" step="5" placeholder="z.B. 30" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        
                        <DialogFooter className="pt-4">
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

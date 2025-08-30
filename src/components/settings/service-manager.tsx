
'use client';

import React, { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreVertical, PlusCircle } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { ServiceForm } from "./service-form";
import { getSalonServices, deleteSalonService, type SalonService } from "@/lib/firebase/salon-service";

interface ServiceManagerProps {
    salonId: string;
}

function ServiceManagerLoader() {
    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-10 w-48" />
            </div>
            <div className="border rounded-md">
                 <div className="flex items-center justify-between p-4 border-b">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-4 w-8" />
                </div>
                 {[...Array(2)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border-b">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-8 w-8 rounded-md" />
                    </div>
                ))}
            </div>
        </div>
    )
}

export function ServiceManager({ salonId }: ServiceManagerProps) {
    const [services, setServices] = useState<SalonService[]>([]);
    const [loading, setLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedService, setSelectedService] = useState<SalonService | null>(null);
    const { toast } = useToast();

    const fetchServices = async () => {
        try {
            setLoading(true);
            const fetchedServices = await getSalonServices(salonId);
            setServices(fetchedServices);
        } catch (error) {
            toast({ title: "Fehler", description: "Dienstleistungen konnten nicht geladen werden.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchServices();
    }, [salonId]);

    const handleAddClick = () => {
        setSelectedService(null);
        setIsFormOpen(true);
    };

    const handleEditClick = (service: SalonService) => {
        setSelectedService(service);
        setIsFormOpen(true);
    };

    const handleDeleteClick = (service: SalonService) => {
        setSelectedService(service);
        setIsDeleteDialogOpen(true);
    };

    const confirmDelete = async () => {
        if (selectedService?.id) {
            try {
                await deleteSalonService(salonId, selectedService.id);
                toast({ title: "Erfolg", description: "Dienstleistung wurde gelöscht." });
                fetchServices();
            } catch (error) {
                toast({ title: "Fehler", description: "Dienstleistung konnte nicht gelöscht werden.", variant: "destructive" });
            } finally {
                setIsDeleteDialogOpen(false);
                setSelectedService(null);
            }
        }
    };

    const handleFormSuccess = () => {
        setIsFormOpen(false);
        fetchServices();
    };

    if (loading) {
        return <ServiceManagerLoader />;
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-end">
                <Button onClick={handleAddClick}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Dienstleistung hinzufügen
                </Button>
            </div>
            <div className="border rounded-md">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Dauer (Min)</TableHead>
                            <TableHead>Preis (€)</TableHead>
                            <TableHead className="text-right">Aktionen</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {services.map((service) => (
                            <TableRow key={service.id}>
                                <TableCell className="font-medium">{service.name}</TableCell>
                                <TableCell>{service.duration}</TableCell>
                                <TableCell>{service.price.toFixed(2)}</TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button size="icon" variant="ghost">
                                                <MoreVertical className="w-4 h-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuItem onClick={() => handleEditClick(service)}>Bearbeiten</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteClick(service)}>Löschen</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                         {services.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center text-muted-foreground h-24">
                                    Noch keine Dienstleistungen hinzugefügt.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {isFormOpen && (
                <ServiceForm
                    isOpen={isFormOpen}
                    setIsOpen={setIsFormOpen}
                    service={selectedService}
                    salonId={salonId}
                    onSuccess={handleFormSuccess}
                />
            )}

            <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Sind Sie sicher?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Diese Aktion kann nicht rückgängig gemacht werden. Die Dienstleistung wird dauerhaft gelöscht.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Abbrechen</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmDelete}>Löschen</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}

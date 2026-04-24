
'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreVertical } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { type NfcOrder, updateNfcOrderStatus, deleteNfcOrder } from '@/lib/firebase/nfc-order-service';
import Link from 'next/link';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';

function AdminNfcOrdersPageLoader() {
    return (
        <div className="p-4 md:p-8 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <Skeleton className="h-8 w-64 mb-2" />
                    <Skeleton className="h-4 w-96" />
                </div>
            </div>
            <Card>
                <CardContent className="pt-6">
                    <div className="space-y-4">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="flex items-center justify-between p-2">
                                <Skeleton className="h-4 w-1/4" />
                                <Skeleton className="h-4 w-1/4" />
                                <Skeleton className="h-4 w-1/4" />
                                <Skeleton className="h-4 w-1/4" />
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

export default function AdminNfcOrdersPage() {
    const [orders, setOrders] = useState<NfcOrder[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const ordersRef = collection(db, "nfcOrders");
        const q = query(ordersRef, orderBy("createdAt", "desc"));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetchedOrders = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                createdAt: doc.data().createdAt?.toDate().toISOString() || new Date().toISOString(),
            } as NfcOrder));
            setOrders(fetchedOrders);
            setLoading(false);
        }, (error) => {
            toast({ title: "Fehler", description: "Bestellungen konnten nicht geladen werden.", variant: "destructive" });
            setLoading(false);
        });

        return () => unsubscribe();
    }, [toast]);
    
    const handleUpdateStatus = async (orderId: string, status: 'pending' | 'completed') => {
        try {
            await updateNfcOrderStatus(orderId, status);
            toast({ title: "Erfolg", description: "Bestellstatus wurde aktualisiert." });
        } catch (error) {
            toast({ title: "Fehler", description: "Status konnte nicht aktualisiert werden.", variant: "destructive" });
        }
    };
    
    const handleDeleteOrder = async (orderId: string) => {
        try {
            await deleteNfcOrder(orderId);
            toast({ title: "Erfolg", description: "Bestellung wurde gelöscht." });
        } catch (error) {
            toast({ title: "Fehler", description: "Bestellung konnte nicht gelöscht werden.", variant: "destructive" });
        }
    };

    if (loading) {
        return <AdminNfcOrdersPageLoader />;
    }

  return (
    <div className="p-4 md:p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
              <h1 className="text-3xl font-bold">Bestellungen</h1>
              <p className="text-muted-foreground">Eine Liste aller Produkt- und NFC-Karten-Bestellungen.</p>
          </div>
          <Button asChild variant="outline">
              <Link href="/admin/dashboard">Zurück zum Dashboard</Link>
          </Button>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden sm:table-cell">Bestelldatum</TableHead>
                <TableHead>Kunde</TableHead>
                <TableHead className="hidden md:table-cell">Lieferadresse</TableHead>
                <TableHead>Produkt</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aktionen</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="hidden sm:table-cell">{new Date(order.createdAt).toLocaleString('de-DE')}</TableCell>
                  <TableCell className="font-medium">
                    <div>{order.userName || 'N/A'}</div>
                    <div className="text-sm text-muted-foreground">{order.userEmail}</div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm">
                    {order.shippingAddress ? (
                        <div>
                            <div>{order.shippingAddress.name}</div>
                            <div>{order.shippingAddress.address}</div>
                            <div>{order.shippingAddress.zip} {order.shippingAddress.city}</div>
                        </div>
                    ) : 'N/A'}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{order.cardType}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={order.status === 'completed' ? 'default' : 'outline'} className={order.status === 'completed' ? 'bg-green-600' : ''}>
                        {order.status === 'pending' ? 'Ausstehend' : 'Abgeschlossen'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="ghost">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, 'completed')} disabled={order.status === 'completed'}>
                          Als abgeschlossen markieren
                        </DropdownMenuItem>
                         <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, 'pending')} disabled={order.status === 'pending'}>
                          Als ausstehend markieren
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                            <Link href={`/admin/users/${order.userId}`}>Kundenprofil ansehen</Link>
                        </DropdownMenuItem>
                         <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteOrder(order.id)}>
                            Bestellung löschen
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
               {orders.length === 0 && (
                <TableRow>
                    <TableCell colSpan={6} className="text-center text-muted-foreground h-24">
                        Keine Bestellungen gefunden.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

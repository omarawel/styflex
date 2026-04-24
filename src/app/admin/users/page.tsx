
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreVertical } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { toggleUserDisabledStatus, type AdminUser } from "@/lib/firebase/admin-service";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase/config";

function AdminUsersPageLoader() {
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
                                <div className="flex items-center gap-4">
                                    <Skeleton className="h-10 w-10 rounded-full" />
                                    <div className="space-y-1">
                                        <Skeleton className="h-4 w-32" />
                                        <Skeleton className="h-3 w-40" />
                                    </div>
                                </div>
                                <Skeleton className="h-5 w-16" />
                                <Skeleton className="h-4 w-24" />
                                <Skeleton className="h-8 w-8" />
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

export default function AdminUsersPage() {
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();

    useEffect(() => {
        const usersRef = collection(db, "users");
        const q = query(usersRef, orderBy("createdAt", "desc"));
        
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const allUsers = snapshot.docs.map(doc => ({...doc.data(), uid: doc.id } as AdminUser));
            setUsers(allUsers);
            setLoading(false);
        }, (error) => {
            console.error("Failed to fetch users:", error);
            toast({ title: "Fehler", description: "Benutzer konnten nicht geladen werden.", variant: "destructive" });
            setLoading(false);
        });

        return () => unsubscribe();
    }, [toast]);

    const handleToggleUserStatus = async (user: AdminUser) => {
        try {
            await toggleUserDisabledStatus(user.uid, !!user.disabled);
            toast({ title: "Erfolg", description: `Benutzerstatus wurde aktualisiert.` });
        } catch (error) {
            toast({ title: "Fehler", description: "Aktion konnte nicht ausgeführt werden.", variant: "destructive" });
        }
    }
    
    if (loading) {
        return <AdminUsersPageLoader />;
    }

    return (
        <div className="p-4 md:p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
              <div>
                  <h1 className="text-3xl font-bold">Benutzer verwalten</h1>
                  <p className="text-muted-foreground">Eine Liste aller registrierten Benutzer in Ihrem System.</p>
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
                                <TableHead>Name</TableHead>
                                <TableHead>Rolle</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="hidden md:table-cell">Registriert am</TableHead>
                                <TableHead className="text-right">Aktionen</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.map(user => (
                                <TableRow key={user.uid}>
                                    <TableCell>
                                        <div className="font-medium">{user.salonName || user.name || 'N/A'}</div>
                                        <div className="text-sm text-muted-foreground">{user.email}</div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={user.role === 'salon' ? 'secondary' : user.role === 'admin' ? 'default' : 'outline'}>{user.role}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        {user.role === 'salon' ? (
                                            <Badge variant={user.approved ? 'default' : 'destructive'} className={user.approved ? 'bg-green-600' : ''}>
                                                {user.approved ? 'Genehmigt' : 'Ausstehend'}
                                            </Badge>
                                        ) : (
                                            <Badge variant={user.disabled ? 'destructive' : 'default'} className={!user.disabled ? 'bg-green-600' : ''}>
                                                {user.disabled ? 'Gesperrt' : 'Aktiv'}
                                            </Badge>
                                        )}
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">{user.createdAt ? new Date(user.createdAt).toLocaleDateString('de-DE') : 'N/A'}</TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button size="icon" variant="ghost">
                                                    <MoreVertical className="w-4 h-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem asChild>
                                                    <Link href={`/admin/users/${user.uid}`}>Profil ansehen</Link>
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleToggleUserStatus(user)} className={user.disabled ? '' : 'text-destructive'}>
                                                    {user.disabled ? 'Benutzer entsperren' : 'Benutzer sperren'}
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {users.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center text-muted-foreground">
                                        Keine Benutzer gefunden.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}


'use client';

import { SalonWelcomeHeader } from './salon-welcome-header';
import { SalonStatsCards } from './salon-stats-cards';
import { SalonQuickActions } from './salon-quick-actions';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAuth } from '@/context/auth-context';
import { useEffect, useState } from 'react';
import { collection, query, where, getDocs, orderBy, limit, Timestamp } from "firebase/firestore";
import { startOfDay, endOfDay } from 'date-fns';
import { db } from '@/lib/firebase/config';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Clock, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface SalonBooking {
  id: string;
  userId: string;
  userName?: string; 
  userEmail?: string;
  services: string[];
  date: Timestamp;
  time: string;
}

function UpcomingAppointmentsLoader() {
    return (
        <Card>
            <CardHeader>
                <Skeleton className="h-6 w-1/2" />
                <Skeleton className="h-4 w-3/4" />
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="flex items-center justify-between">
                             <div className="flex items-center gap-3">
                                <Skeleton className="w-10 h-10 rounded-full" />
                                <div className="space-y-1">
                                    <Skeleton className="h-4 w-24" />
                                    <Skeleton className="h-3 w-32" />
                                </div>
                            </div>
                            <Skeleton className="h-4 w-20" />
                            <Skeleton className="h-4 w-28" />
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}


export function SalonDashboard() {
  const { user } = useAuth();
  const [todaysBookings, setTodaysBookings] = useState<SalonBooking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTodaysBookings = async () => {
        if (!user || user.role !== 'salon') {
             setIsLoading(false);
            return;
        };

        try {
            const today = new Date();
            const startOfToday = startOfDay(today);
            const endOfToday = endOfDay(today);

            // Simplified query to avoid complex index
            const q = query(
                collection(db, "bookings"),
                where("salonId", "==", user.uid),
                where("date", ">=", startOfToday),
                where("date", "<=", endOfToday)
            );
            
            const querySnapshot = await getDocs(q);
            const bookings: SalonBooking[] = [];
            
            for (const docSnapshot of querySnapshot.docs) {
                const bookingData = { id: docSnapshot.id, ...docSnapshot.data() } as SalonBooking;
                
                // Fetch user data for each booking
                const userDocQuery = query(collection(db, 'users'), where('uid', '==', bookingData.userId), limit(1));
                const userDoc = await getDocs(userDocQuery);
                
                if (!userDoc.empty) {
                    const userData = userDoc.docs[0].data();
                    bookingData.userName = userData.name || userData.email.split('@')[0];
                    bookingData.userEmail = userData.email;
                }
                bookings.push(bookingData);
            }
            // Sort by time string client-side
            bookings.sort((a, b) => a.time.localeCompare(b.time));
            setTodaysBookings(bookings);

        } catch (error) {
            console.error("Error fetching today's bookings:", error);
        } finally {
            setIsLoading(false);
        }
    }
    
    fetchTodaysBookings();
  }, [user]);

  const showPendingApprovalAlert = user?.approved === false;
  const showPendingChangesAlert = user?.profileStatus === 'pending_changes';


  return (
    <div className="flex flex-col gap-8 p-4 md:p-8">
        <SalonWelcomeHeader />

        {showPendingApprovalAlert && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Ihr Salon wartet auf Freischaltung</AlertTitle>
                <AlertDescription>
                    Ihr Salonprofil wurde noch nicht vom Administrator genehmigt. Sie können Ihr Profil vervollständigen, aber es ist noch nicht öffentlich sichtbar.
                </AlertDescription>
            </Alert>
        )}

        {showPendingChangesAlert && (
             <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Ihre Profiländerungen werden überprüft</AlertTitle>
                <AlertDescription>
                    Die von Ihnen vorgenommenen Änderungen am öffentlichen Profil werden derzeit vom Admin-Team geprüft und sind in Kürze sichtbar.
                </AlertDescription>
            </Alert>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SalonStatsCards />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                {isLoading ? <UpcomingAppointmentsLoader /> : (
                    <Card>
                        <CardHeader>
                            <CardTitle>Heutige Termine</CardTitle>
                            <CardDescription>Eine Übersicht aller Termine für heute.</CardDescription>
                        </CardHeader>
                        <CardContent>
                             {todaysBookings.length > 0 ? (
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Kunde</TableHead>
                                            <TableHead>Uhrzeit</TableHead>
                                            <TableHead>Dienstleistung</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {todaysBookings.map(booking => (
                                            <TableRow key={booking.id}>
                                                <TableCell>
                                                     <div className="flex items-center gap-3">
                                                        <Avatar>
                                                            <AvatarImage src={`https://picsum.photos/seed/${booking.userId}/100/100`} />
                                                            <AvatarFallback>{booking.userName?.charAt(0) || '?'}</AvatarFallback>
                                                        </Avatar>
                                                        <div>
                                                            <div className="font-medium">{booking.userName}</div>
                                                            <div className="text-sm text-muted-foreground">{booking.userEmail}</div>
                                                        </div>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline" className="gap-1.5 pl-2">
                                                        <Clock className="w-3.5 h-3.5" />
                                                        {booking.time}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>{booking.services.join(', ')}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                             ) : (
                                <div className="border-2 border-dashed rounded-lg h-64 flex items-center justify-center">
                                    <p className="text-muted-foreground text-center">Keine Termine für heute.</p>
                                </div>
                             )}
                        </CardContent>
                    </Card>
                )}
            </div>
            <div>
                <SalonQuickActions />
            </div>
        </div>
    </div>
  );
}

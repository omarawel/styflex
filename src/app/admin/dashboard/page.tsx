
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Users, Building, LineChart, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const recentUsers = [
    { id: 1, name: "Anna Müller", email: "anna.m@example.com", role: "customer", date: "2024-07-28" },
    { id: 2, name: "Glamour Studio", email: "contact@glamour-studio.de", role: "salon", date: "2024-07-28" },
    { id: 3, name: "Ben Weber", email: "ben.w@example.com", role: "customer", date: "2024-07-27" },
];

const pendingSalons = [
    { id: 1, name: "Barber Bros", email: "info@barberbros.de", date: "2024-07-26" },
    { id: 2, name: "Nail Art Deluxe", email: "nails@deluxe.com", date: "2024-07-25" },
];

export default function AdminDashboardPage() {
  return (
    <div className="p-4 md:p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">Übersicht und Verwaltung der StyFlex-Plattform.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Gesamte Benutzer</CardTitle>
                <Users className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">1.245</div>
                <p className="text-xs text-muted-foreground">+50 in der letzten Woche</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Aktive Salons</CardTitle>
                <Building className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">89</div>
                <p className="text-xs text-muted-foreground">+5 in diesem Monat</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Umsatz (Dieser Monat)</CardTitle>
                <LineChart className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">€ 8.123,45</div>
                <p className="text-xs text-muted-foreground">Ziel: € 10.000</p>
            </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
            <CardHeader>
                <CardTitle>Zuletzt registrierte Benutzer</CardTitle>
                <CardDescription>Die neuesten Benutzer und Salons auf der Plattform.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Rolle</TableHead>
                            <TableHead>Registriert am</TableHead>
                             <TableHead className="text-right">Aktionen</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {recentUsers.map(user => (
                            <TableRow key={user.id}>
                                <TableCell>
                                    <div className="font-medium">{user.name}</div>
                                    <div className="text-sm text-muted-foreground">{user.email}</div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant={user.role === 'salon' ? 'secondary' : 'outline'}>{user.role}</Badge>
                                </TableCell>
                                <TableCell>{user.date}</TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button size="icon" variant="ghost">
                                                <MoreVertical className="w-4 h-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent>
                                            <DropdownMenuItem>Profil ansehen</DropdownMenuItem>
                                            <DropdownMenuItem>Benutzer sperren</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Ausstehende Salon-Genehmigungen</CardTitle>
                <CardDescription>Diese Salons warten auf ihre Freischaltung.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Salon Name</TableHead>
                            <TableHead>E-Mail</TableHead>
                            <TableHead className="text-right">Aktion</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {pendingSalons.map(salon => (
                            <TableRow key={salon.id}>
                                <TableCell className="font-medium">{salon.name}</TableCell>
                                <TableCell>{salon.email}</TableCell>
                                <TableCell className="text-right space-x-2">
                                    <Button size="sm" variant="outline">Ablehnen</Button>
                                    <Button size="sm">Genehmigen</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                         {pendingSalons.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={3} className="text-center text-muted-foreground">
                                    Keine ausstehenden Genehmigungen.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}

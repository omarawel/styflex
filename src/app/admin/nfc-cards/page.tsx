
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlusCircle, MoreVertical } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const nfcCards = [
    { id: "NFC-001", salon: "Glamour Studio", type: "Premium (Bambus)", status: "Active", assignedDate: "2024-07-20" },
    { id: "NFC-002", salon: "Barber Bros", type: "Standard (PVC)", status: "Active", assignedDate: "2024-07-21" },
    { id: "NFC-003", salon: "Nail Art Deluxe", type: "Standard (PVC)", status: "Inactive", assignedDate: "2024-06-15" },
    { id: "NFC-004", salon: "Elegance Spa", type: "Pro (Metall)", status: "Active", assignedDate: "2024-07-25" },
];

export default function AdminNfcCardsPage() {
  return (
    <div className="p-4 md:p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
              <h1 className="text-3xl font-bold">NFC-Karten verwalten</h1>
              <p className="text-muted-foreground">Erstellen, aktivieren und verwalten Sie NFC-Karten für Salons.</p>
          </div>
          <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Neue Karte erstellen
          </Button>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Karten ID</TableHead>
                <TableHead>Zugewiesener Salon</TableHead>
                <TableHead className="hidden md:table-cell">Typ</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Zugewiesen am</TableHead>
                <TableHead className="text-right">Aktionen</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {nfcCards.map((card) => (
                <TableRow key={card.id}>
                  <TableCell className="font-medium">{card.id}</TableCell>
                  <TableCell>{card.salon}</TableCell>
                  <TableCell className="hidden md:table-cell">{card.type}</TableCell>
                  <TableCell>
                    <Badge variant={card.status === 'Active' ? 'default' : 'outline'} className={card.status === 'Active' ? 'bg-green-600' : ''}>{card.status}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{card.assignedDate}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="ghost">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>Deaktivieren</DropdownMenuItem>
                        <DropdownMenuItem>Salon neu zuweisen</DropdownMenuItem>
                         <DropdownMenuItem className="text-destructive">Karte löschen</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

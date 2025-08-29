
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Search, FileDown } from "lucide-react";

const clients = [
  {
    name: "Anna Müller",
    email: "anna.m@example.com",
    lastVisit: "2024-07-15",
    totalSpent: "€ 450.00",
    status: "Active",
    avatar: "https://picsum.photos/100/100?random=1",
  },
  {
    name: "Ben Weber",
    email: "ben.w@example.com",
    lastVisit: "2024-06-28",
    totalSpent: "€ 280.50",
    status: "Active",
    avatar: "https://picsum.photos/100/100?random=2",
  },
  {
    name: "Clara Schmidt",
    email: "clara.s@example.com",
    lastVisit: "2024-03-10",
    totalSpent: "€ 120.00",
    status: "Inactive",
    avatar: "https://picsum.photos/100/100?random=3",
  },
  {
    name: "David Klein",
    email: "david.k@example.com",
    lastVisit: "2024-07-22",
    totalSpent: "€ 850.75",
    status: "VIP",
    avatar: "https://picsum.photos/100/100?random=4",
  }
];

export default function ClientsPage() {
  return (
    <div className="p-4 md:p-8">
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <CardTitle>Kunden verwalten</CardTitle>
                <CardDescription>Hier sehen und verwalten Sie Ihre Kunden.</CardDescription>
              </div>
              <div className="flex items-center gap-2 w-full md:w-auto">
                  <Button variant="outline">
                      <FileDown className="mr-2 h-4 w-4" />
                      Liste exportieren
                  </Button>
                  <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Neuen Kunden hinzufügen
                  </Button>
              </div>
          </div>
           <div className="relative mt-4">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Kunden suchen..." className="pl-8 w-full md:w-1/3" />
            </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Kunde</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Letzter Besuch</TableHead>
                <TableHead className="text-right">Gesamtausgaben</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.email}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarImage src={client.avatar} alt={client.name} />
                            <AvatarFallback>{client.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <div className="font-medium">{client.name}</div>
                            <div className="text-sm text-muted-foreground">{client.email}</div>
                        </div>
                    </div>
                  </TableCell>
                   <TableCell>
                     <Badge 
                        variant={client.status === 'Active' ? 'secondary' : client.status === 'VIP' ? 'default' : 'outline'}
                        className={client.status === 'VIP' ? 'bg-yellow-400 text-yellow-900' : ''}
                    >
                        {client.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{client.lastVisit}</TableCell>
                  <TableCell className="text-right">{client.totalSpent}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

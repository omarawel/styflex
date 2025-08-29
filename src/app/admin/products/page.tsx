
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlusCircle, MoreVertical, Star } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import Image from "next/image";

const products = [
    { id: "PROD-001", name: "Wella Organic Shampoo", brand: "Wella", price: "€24.99", stock: 150, rating: 4.8, imgSrc: "https://picsum.photos/100/100?random=21" },
    { id: "PROD-002", name: "Schwarzkopf Styling Gel", brand: "Schwarzkopf", price: "€19.99", stock: 88, rating: 4.5, imgSrc: "https://picsum.photos/100/100?random=22" },
    { id: "PROD-003", name: "Nivea Facial Cleanser", brand: "Nivea", price: "€29.99", stock: 210, rating: 4.9, imgSrc: "https://picsum.photos/100/100?random=23" },
    { id: "PROD-004", name: "L'Oréal Pro Hair Spray", brand: "L'Oréal", price: "€15.50", stock: 0, rating: 4.7, imgSrc: "https://picsum.photos/100/100?random=24" },
];

export default function AdminProductsPage() {
  return (
    <div className="p-4 md:p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
              <h1 className="text-3xl font-bold">Shop-Produkte verwalten</h1>
              <p className="text-muted-foreground">Fügen Sie neue Produkte hinzu und bearbeiten Sie den Lagerbestand.</p>
          </div>
          <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Neues Produkt hinzufügen
          </Button>
      </div>
      <Card>
        <CardContent className="pt-6">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produkt</TableHead>
                <TableHead>Preis</TableHead>
                <TableHead>Lagerbestand</TableHead>
                <TableHead>Bewertung</TableHead>
                <TableHead className="text-right">Aktionen</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">
                     <div className="flex items-center gap-3">
                        <Image src={product.imgSrc} alt={product.name} width={40} height={40} className="rounded-md" />
                        <div>
                            <div className="font-medium">{product.name}</div>
                            <div className="text-sm text-muted-foreground">{product.brand}</div>
                        </div>
                    </div>
                  </TableCell>
                  <TableCell>{product.price}</TableCell>
                  <TableCell>
                    <Badge variant={product.stock > 0 ? 'secondary' : 'destructive'}>{product.stock > 0 ? `${product.stock} im Lager` : 'Ausverkauft'}</Badge>
                  </TableCell>
                  <TableCell>
                     <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        {product.rating}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="ghost">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>Produkt bearbeiten</DropdownMenuItem>
                        <DropdownMenuItem>Lagerbestand anpassen</DropdownMenuItem>
                         <DropdownMenuItem className="text-destructive">Produkt entfernen</DropdownMenuItem>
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

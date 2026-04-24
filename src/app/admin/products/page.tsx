
'use client';

import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlusCircle, MoreVertical, Star } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import Image from "next/image";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { deleteProduct, type Product } from "@/lib/firebase/product-service";
import { ProductForm } from "@/components/admin/product-form";
import { Skeleton } from "@/components/ui/skeleton";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import Link from "next/link";

function AdminProductsPageLoader() {
    return (
        <div className="p-4 md:p-8 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <Skeleton className="h-8 w-64 mb-2" />
                    <Skeleton className="h-4 w-96" />
                </div>
                <Skeleton className="h-10 w-48" />
            </div>
            <Card>
                <CardContent className="pt-6">
                    <div className="space-y-4">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="flex items-center justify-between p-2">
                                <div className="flex items-center gap-4">
                                    <Skeleton className="h-10 w-10 rounded-md" />
                                    <div className="space-y-1">
                                        <Skeleton className="h-4 w-40" />
                                        <Skeleton className="h-3 w-24" />
                                    </div>
                                </div>
                                <Skeleton className="h-4 w-20" />
                                <Skeleton className="h-5 w-24" />
                                <Skeleton className="h-8 w-8" />
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}


export default function AdminProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [isEditFormOpen, setIsEditFormOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        const productsRef = collection(db, "products");
        const q = query(productsRef, orderBy("createdAt", "desc"));
        
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetchedProducts = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                createdAt: doc.data().createdAt?.toDate().toISOString()
            } as Product));
            setProducts(fetchedProducts);
            setLoading(false);
        }, (error) => {
            toast({ title: "Fehler", description: "Produkte konnten nicht geladen werden.", variant: "destructive" });
            setLoading(false);
        });

        return () => unsubscribe();
    }, [toast]);

    const handleEditClick = (product: Product) => {
        setSelectedProduct(product);
        setIsEditFormOpen(true);
    };

    const handleDeleteClick = (product: Product) => {
        setSelectedProduct(product);
        setIsDeleteDialogOpen(true);
    };

    const confirmDelete = async () => {
        if (selectedProduct?.id) {
            try {
                await deleteProduct(selectedProduct.id);
                toast({ title: "Erfolg", description: "Produkt wurde gelöscht." });
            } catch (error) {
                toast({ title: "Fehler", description: "Produkt konnte nicht gelöscht werden.", variant: "destructive" });
            } finally {
                setIsDeleteDialogOpen(false);
                setSelectedProduct(null);
            }
        }
    };

    const handleFormSuccess = () => {
        setIsEditFormOpen(false);
    };

    if (loading) {
        return <AdminProductsPageLoader />;
    }

  return (
    <div className="p-4 md:p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
              <h1 className="text-3xl font-bold">Shop-Produkte verwalten</h1>
              <p className="text-muted-foreground">Fügen Sie neue Produkte hinzu und bearbeiten Sie den Lagerbestand.</p>
          </div>
          <Button asChild>
              <Link href="/admin/products/new">
                <PlusCircle className="mr-2 h-4 w-4" />
                Neues Produkt hinzufügen
              </Link>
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
                <TableHead className="hidden sm:table-cell">Bewertung</TableHead>
                <TableHead className="text-right">Aktionen</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">
                     <div className="flex items-center gap-3">
                        <div className="relative h-10 w-10 flex-shrink-0">
                            <Image 
                                src={product.imgSrc || "https://placehold.co/100x100"} 
                                alt={product.name} 
                                fill
                                className="rounded-md object-contain" 
                            />
                        </div>
                        <div>
                            <div className="font-medium">{product.name}</div>
                            <div className="text-sm text-muted-foreground">{product.brand}</div>
                        </div>
                    </div>
                  </TableCell>
                  <TableCell>
                     {product.salePrice ? (
                        <div className="flex items-center gap-2">
                            <span className="text-destructive font-bold">€{product.salePrice.toFixed(2)}</span>
                            <span className="text-muted-foreground line-through text-xs">€{product.price.toFixed(2)}</span>
                        </div>
                    ) : (
                        `€${product.price.toFixed(2)}`
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={product.stock > 0 ? 'secondary' : 'destructive'}>{product.stock > 0 ? `${product.stock} im Lager` : 'Ausverkauft'}</Badge>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                     <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        {product.rating.toFixed(1)}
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
                        <DropdownMenuItem onClick={() => handleEditClick(product)}>Produkt bearbeiten</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleEditClick(product)}>Lagerbestand anpassen</DropdownMenuItem>
                         <DropdownMenuItem className="text-destructive" onClick={() => handleDeleteClick(product)}>Produkt entfernen</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {products.length === 0 && (
                <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground h-24">
                        Noch keine Produkte hinzugefügt.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      {isEditFormOpen && (
        <ProductForm 
            isOpen={isEditFormOpen}
            setIsOpen={setIsEditFormOpen}
            product={selectedProduct}
            onSuccess={handleFormSuccess}
        />
      )}

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Sind Sie sicher?</AlertDialogTitle>
                <AlertDialogDescription>
                    Diese Aktion kann nicht rückgängig gemacht werden. Das Produkt wird dauerhaft aus der Datenbank gelöscht.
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

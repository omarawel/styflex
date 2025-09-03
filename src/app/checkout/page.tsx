
'use client';

import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/auth-context";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState, Suspense } from "react";
import { CreditCard, Lock, ShoppingBag } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { createNfcOrder } from "@/lib/firebase/nfc-order-service";

type Address = {
    name: string;
    address: string;
    city: string;
    zip: string;
    country: string;
};

function CheckoutForm() {
    const { user } = useAuth();
    const searchParams = useSearchParams();
    const router = useRouter();
    const { toast } = useToast();

    const [email, setEmail] = useState('');
    const [address, setAddress] = useState<Address>({ name: '', address: '', city: 'Düsseldorf', zip: '', country: 'Deutschland' });
    const [isLoading, setIsLoading] = useState(false);

    // Generic product details from URL
    const itemType = searchParams.get('itemType') || 'Produkt';
    const itemName = searchParams.get('itemName') || 'Unbekannt';
    const price = searchParams.get('price') || '0.00';
    const isNfcCard = itemType === 'NFC Karte';

    useEffect(() => {
        if (user?.email) {
            setEmail(user.email);
        }
        if (!itemName) {
            router.push('/'); // Redirect if no item is selected
        }
    }, [user, itemName, router]);

    const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setAddress(prev => ({ ...prev, [e.target.id]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) {
            toast({ title: "Anmeldung erforderlich", description: "Bitte melden Sie sich an, um die Bestellung abzuschließen.", variant: "destructive" });
            router.push('/auth');
            return;
        }
        setIsLoading(true);
        try {
            // We can reuse the NFC order service for all physical products for simplicity
            await createNfcOrder({
                cardType: `${itemType}: ${itemName}`, // Store the full item description
                userId: user.uid,
                userEmail: user.email || email,
                userName: user.name || address.name,
                shippingAddress: address,
            });
            toast({ title: "Bestellung erfolgreich!", description: "Vielen Dank für Ihre Bestellung." });
            router.push('/dashboard');
        } catch (error) {
            toast({ title: "Fehler", description: "Ihre Bestellung konnte nicht verarbeitet werden.", variant: "destructive" });
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="container mx-auto max-w-6xl p-4 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Left Side: Form */}
                <div className="order-2 lg:order-1">
                    <form className="space-y-8" onSubmit={handleSubmit}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Kontaktinformationen</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    <Label htmlFor="email">E-Mail-Adresse</Label>
                                    <Input id="email" type="email" placeholder="ihre.email@beispiel.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Lieferadresse</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Vollständiger Name</Label>
                                    <Input id="name" placeholder="Max Mustermann" value={address.name} onChange={handleAddressChange} required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="address">Straße und Hausnummer</Label>
                                    <Input id="address" placeholder="Musterstraße 1" value={address.address} onChange={handleAddressChange} required />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="city">Stadt</Label>
                                        <Input id="city" placeholder="Düsseldorf" value={address.city} onChange={handleAddressChange} required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="zip">Postleitzahl</Label>
                                        <Input id="zip" placeholder="40213" value={address.zip} onChange={handleAddressChange} required />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="country">Land</Label>
                                    <Input id="country" value={address.country} onChange={handleAddressChange} required />
                                </div>
                            </CardContent>
                        </Card>
                        
                         <Card>
                            <CardHeader>
                                <CardTitle>Zahlungsinformationen</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="card-number">Kartennummer</Label>
                                    <Input id="card-number" placeholder="1234 5678 9123 4567" required />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="expiry">Gültig bis (MM/JJ)</Label>
                                        <Input id="expiry" placeholder="12/25" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="cvc">CVC</Label>
                                        <Input id="cvc" placeholder="123" required />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Button type="submit" size="lg" className="w-full text-lg" disabled={isLoading}>
                            <Lock className="mr-2 h-5 w-5" />
                            {isLoading ? 'Wird bearbeitet...' : `Jetzt kaufen (€${price})`}
                        </Button>
                    </form>
                </div>

                {/* Right Side: Order Summary */}
                <div className="order-1 lg:order-2">
                    <Card className="sticky top-24">
                        <CardHeader>
                            <CardTitle>Bestellübersicht</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="relative h-16 w-16 rounded-md border overflow-hidden flex-shrink-0 flex items-center justify-center">
                                            {isNfcCard ? <CreditCard className="h-8 w-8 text-muted-foreground"/> : <ShoppingBag className="h-8 w-8 text-muted-foreground" />}
                                        <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">1</span>
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium">{itemType}</p>
                                        <p className="text-sm text-muted-foreground">{itemName}</p>
                                    </div>
                                    <p className="font-medium">€{price}</p>
                                </div>
                            </div>
                            <Separator className="my-6" />
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <p className="text-muted-foreground">Zwischensumme</p>
                                    <p>€{price}</p>
                                </div>
                                <div className="flex justify-between">
                                    <p className="text-muted-foreground">Versand</p>
                                    <p>Kostenlos</p>
                                </div>
                                <Separator className="my-2" />
                                <div className="flex justify-between font-bold text-lg">
                                    <p>Gesamtsumme</p>
                                    <p>€{price}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}


export default function CheckoutPage() {
    return (
        <Suspense fallback={<div>Wird geladen...</div>}>
            <CheckoutForm />
        </Suspense>
    )
}

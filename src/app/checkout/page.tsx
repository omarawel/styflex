
'use client';

import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/context/cart-context";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/context/auth-context";
import { useEffect, useState } from "react";
import { CreditCard, Lock } from "lucide-react";

export default function CheckoutPage() {
    const { cartItems, getCartTotal, getCartDiscount } = useCart();
    const { user } = useAuth();
    const [email, setEmail] = useState('');

    useEffect(() => {
        if (user?.email) {
            setEmail(user.email);
        }
    }, [user]);

    const total = getCartTotal();
    const discount = getCartDiscount();
    const finalTotal = total - discount;

    return (
        <div className="container mx-auto max-w-6xl p-4 md:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Left Side: Form */}
                <div className="order-2 lg:order-1">
                    <form className="space-y-8">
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
                                    <Input id="name" placeholder="Max Mustermann" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="address">Straße und Hausnummer</Label>
                                    <Input id="address" placeholder="Musterstraße 1" required />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="city">Stadt</Label>
                                        <Input id="city" placeholder="Düsseldorf" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="zip">Postleitzahl</Label>
                                        <Input id="zip" placeholder="40213" required />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="country">Land</Label>
                                    <Input id="country" defaultValue="Deutschland" required />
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

                        <Button type="submit" size="lg" className="w-full text-lg">
                            <Lock className="mr-2 h-5 w-5" />
                            Jetzt kaufen (€{finalTotal.toFixed(2)})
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
                                {cartItems.map((item, index) => (
                                    <div key={`${item.name}-${index}`} className="flex items-center gap-4">
                                        <div className="relative h-16 w-16 rounded-md border overflow-hidden flex-shrink-0">
                                             <Image
                                                src={item.imgSrc}
                                                alt={item.name}
                                                fill
                                                className="object-contain"
                                            />
                                            <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs">1</span>
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-medium">{item.name}</p>
                                            <p className="text-sm text-muted-foreground">{item.brand}</p>
                                        </div>
                                        <p className="font-medium">{item.price}</p>
                                    </div>
                                ))}
                            </div>
                            <Separator className="my-6" />
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <p className="text-muted-foreground">Zwischensumme</p>
                                    <p>€{total.toFixed(2)}</p>
                                </div>
                                 {discount > 0 && (
                                    <div className="flex justify-between text-primary">
                                        <p>3-für-2 Rabatt</p>
                                        <p>-€{discount.toFixed(2)}</p>
                                    </div>
                                )}
                                <div className="flex justify-between">
                                    <p className="text-muted-foreground">Versand</p>
                                    <p>Kostenlos</p>
                                </div>
                                <Separator className="my-2" />
                                <div className="flex justify-between font-bold text-lg">
                                    <p>Gesamtsumme</p>
                                    <p>€{finalTotal.toFixed(2)}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}


'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';
import Image from 'next/image';
import { Trash2 } from 'lucide-react';
import { Separator } from '../ui/separator';
import Link from 'next/link';

export function CartSheet() {
  const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, getCartTotal, getCartDiscount } = useCart();
  const total = getCartTotal();
  const discount = getCartDiscount();

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Dein Warenkorb</SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto">
          {cartItems.length === 0 ? (
            <p className="text-muted-foreground text-center mt-8">Dein Warenkorb ist leer.</p>
          ) : (
            <ul className="divide-y divide-border">
              {cartItems.map((item, index) => (
                <li key={`${item.name}-${index}`} className="flex py-4">
                  <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border">
                    <Image
                      src={item.imgSrc}
                      alt={item.name}
                      width={100}
                      height={100}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="ml-4 flex flex-1 flex-col">
                    <div>
                      <div className="flex justify-between text-base font-medium text-foreground">
                        <h3>{item.name}</h3>
                        <p className="ml-4">{item.price}</p>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{item.brand}</p>
                    </div>
                    <div className="flex flex-1 items-end justify-between text-sm">
                      <p className="text-muted-foreground">Qty 1</p>
                      <div className="flex">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="text-muted-foreground hover:text-destructive"
                          onClick={() => removeFromCart(item)}
                        >
                          <span className="sr-only">Artikel entfernen</span>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        {cartItems.length > 0 && (
          <SheetFooter className="flex-col space-y-4 border-t pt-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <p>Zwischensumme</p>
                <p>€{total.toFixed(2)}</p>
              </div>
               {discount > 0 && (
                <div className="flex justify-between text-primary">
                  <p>3-für-2 Rabatt</p>
                  <p>-€{discount.toFixed(2)}</p>
                </div>
              )}
               <Separator />
               <div className="flex justify-between text-base font-medium">
                <p>Gesamtsumme</p>
                <p>€{(total - discount).toFixed(2)}</p>
              </div>
            </div>
            <Button asChild className="w-full" onClick={() => setIsCartOpen(false)}>
              <Link href="/checkout">Zur Kasse</Link>
            </Button>
            <Button variant="outline" className="w-full" onClick={() => setIsCartOpen(false)}>
              Weiter einkaufen
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}

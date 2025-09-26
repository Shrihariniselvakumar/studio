'use client';

import Image from 'next/image';
import { useCart } from '@/hooks/use-cart.tsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Trash2, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { CheckoutSimulation } from './checkout-simulation';
import { AnimatePresence, motion } from 'framer-motion';

export function ShoppingCart() {
  const { cartItems, removeFromCart, updateQuantity, subtotal, totalItems } = useCart();
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);

  return (
    <>
      <div className="rounded-lg border bg-card text-card-foreground shadow-lg">
        <div className="p-6">
          <h2 className="text-2xl font-bold tracking-tight">Shopping Cart</h2>
          <p className="text-muted-foreground">{totalItems} items</p>
        </div>
        <Separator />
        <ScrollArea className="h-[350px]">
          <div className="p-6">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <ShoppingBag className="h-16 w-16 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold">Your cart is empty</h3>
                <p className="mt-2 text-sm text-muted-foreground">Add items to get started.</p>
              </div>
            ) : (
              <ul className="space-y-4">
                <AnimatePresence>
                  {cartItems.map(item => (
                    <motion.li
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
                      className="flex items-center gap-4"
                    >
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          data-ai-hint={item.imageHint}
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{item.name}</h4>
                        <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={e => updateQuantity(item.id, parseInt(e.target.value, 10))}
                          className="h-9 w-16 text-center"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-9 w-9 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>
        </ScrollArea>
        {cartItems.length > 0 && (
          <>
            <Separator />
            <div className="p-6">
              <div className="flex justify-between text-lg font-semibold">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <Button
                className="mt-6 w-full bg-accent text-accent-foreground hover:bg-accent/90"
                size="lg"
                onClick={() => setCheckoutOpen(true)}
              >
                Proceed to Checkout
              </Button>
            </div>
          </>
        )}
      </div>
      <CheckoutSimulation isOpen={isCheckoutOpen} onOpenChange={setCheckoutOpen} />
    </>
  );
}

'use client';

import { useCart } from '@/hooks/use-cart.tsx';
import { useToast } from "@/hooks/use-toast";
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Separator } from './ui/separator';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { ScrollArea } from './ui/scroll-area';
import { CheckCircle } from 'lucide-react';

interface CheckoutSimulationProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function CheckoutSimulation({ isOpen, onOpenChange }: CheckoutSimulationProps) {
  const { cartItems, subtotal, clearCart } = useCart();
  const { toast } = useToast();

  const handleCheckout = (event: React.FormEvent) => {
    event.preventDefault();
    onOpenChange(false);
    clearCart();
    toast({
      title: "Order Placed!",
      description: "Thank you for your purchase.",
      action: <CheckCircle className="text-green-500" />,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">Checkout</DialogTitle>
          <DialogDescription>Review your order and complete your purchase.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleCheckout}>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-4 text-lg font-semibold">Order Summary</h3>
              <ScrollArea className="h-64 pr-4">
                <div className="space-y-4">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex justify-between items-center">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="font-medium">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <Separator className="my-4" />
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Payment Information</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="card-name">Name on Card</Label>
                <Input id="card-name" placeholder="John Doe" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="card-number">Card Number</Label>
                <Input id="card-number" placeholder="•••• •••• •••• ••••" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry-date">Expiry Date</Label>
                  <Input id="expiry-date" placeholder="MM/YY" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvc">CVC</Label>
                  <Input id="cvc" placeholder="123" required />
                </div>
              </div>
            </div>
          </div>
        </div>
        <DialogFooter className="mt-8">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">
            Confirm Purchase
          </Button>
        </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

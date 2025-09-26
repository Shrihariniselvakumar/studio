'use client';

import { useEffect, useState } from 'react';
import { useCart } from '@/hooks/use-cart.tsx';
import { generateRecommendations } from '@/ai/flows/ai-powered-recommendations';
import { products } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import Image from 'next/image';
import { Lightbulb, Loader2, ShoppingCart } from 'lucide-react';
import type { Product } from '@/app/types';
import { AnimatePresence, motion } from 'framer-motion';

export function Recommendations() {
  const { cartItems, addToCart } = useCart();
  const [recommended, setRecommended] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchRecommendations = async () => {
      if (cartItems.length > 0) {
        setIsLoading(true);
        try {
          const cartItemNames = cartItems.map(item => item.name);
          const result = await generateRecommendations({ cartItems: cartItemNames });

          const recommendedProducts = result.recommendedItems
            .map(name => products.find(p => p.name.toLowerCase() === name.toLowerCase()))
            .filter((p): p is Product => p !== undefined)
            .filter(p => !cartItems.some(cartItem => cartItem.id === p.id)); // Filter out items already in cart

          setRecommended(recommendedProducts.slice(0, 3)); // Show up to 3 recommendations
        } catch (error) {
          console.error("Failed to fetch recommendations:", error);
          setRecommended([]);
        } finally {
          setIsLoading(false);
        }
      } else {
        setRecommended([]);
      }
    };

    const debounceTimer = setTimeout(fetchRecommendations, 500);
    return () => clearTimeout(debounceTimer);
  }, [cartItems]);

  if (cartItems.length === 0 && !isLoading) {
    return null;
  }

  return (
    <div className="mt-8">
      <h2 className="mb-4 text-2xl font-bold tracking-tight">You might also like...</h2>
      {isLoading ? (
        <div className="flex items-center justify-center rounded-lg border bg-card p-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-4 text-muted-foreground">Generating recommendations...</p>
        </div>
      ) : recommended.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {recommended.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <Card className="flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-xl">
                  <CardHeader className="p-0">
                    <div className="relative aspect-video">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                        data-ai-hint={product.imageHint}
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow p-4">
                    <h3 className="font-semibold">{product.name}</h3>
                    <p className="mt-1 text-lg font-bold text-primary">${product.price.toFixed(2)}</p>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <Button className="w-full" onClick={() => addToCart(product)}>
                       <ShoppingCart className="mr-2 h-4 w-4" />
                       Add to Cart
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border bg-card p-8 text-center">
          <Lightbulb className="h-10 w-10 text-muted-foreground" />
          <p className="mt-4 text-muted-foreground">No recommendations available right now.</p>
        </div>
      )}
    </div>
  );
}

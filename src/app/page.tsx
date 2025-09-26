import { CartProvider } from '@/hooks/use-cart.tsx';
import { ProductList } from '@/components/product-list';
import { ShoppingCart } from '@/components/shopping-cart';
import { Recommendations } from '@/components/recommendations';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
          <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
            <h1 className="text-3xl font-bold tracking-tighter text-primary">
              Cartalyst
            </h1>
            <p className="text-muted-foreground hidden md:block">Your Intelligent Shopping Companion</p>
          </div>
        </header>
        
        <main className="container mx-auto p-4 md:p-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="mb-4 text-2xl font-bold tracking-tight">Products</h2>
              <ProductList />
            </div>
            
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                <ShoppingCart />
              </div>
            </div>
          </div>
          
          <Separator className="my-8 md:my-12" />

          <Recommendations />
        </main>
        
        <footer className="mt-16 border-t">
            <div className="container mx-auto flex h-16 items-center justify-center px-4 md:px-6">
                <p className="text-sm text-muted-foreground">
                    &copy; {new Date().getFullYear()} Cartalyst. All rights reserved.
                </p>
            </div>
        </footer>
      </div>
    </CartProvider>
  );
}

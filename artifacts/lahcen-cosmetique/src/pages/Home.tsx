import React, { useState } from 'react';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import CartPanel from '@/components/CartPanel';
import { products } from '@/data/products';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

export default function Home() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { toast } = useToast();

  const addToCart = (productId: string) => {
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
    toast({
      title: 'تمت الإضافة',
      description: 'تمت إضافة المنتج إلى السلة بنجاح.',
      duration: 2000,
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => {
      const newCart = { ...prev };
      if (newCart[productId] > 1) {
        newCart[productId] -= 1;
      } else {
        delete newCart[productId];
      }
      return newCart;
    });
  };

  const deleteFromCart = (productId: string) => {
    setCart((prev) => {
      const newCart = { ...prev };
      delete newCart[productId];
      return newCart;
    });
  }

  const clearCart = () => {
    setCart({});
    setIsCartOpen(false);
  }

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const handleOrder = () => {
    if (cartCount === 0) {
      toast({
        title: 'السلة فارغة',
        description: 'يرجى إضافة منتجات قبل الطلب عبر الواتساب.',
        variant: 'destructive',
        duration: 3000,
      });
      return;
    }
    
    let message = "مرحباً، أريد طلب المنتجات التالية:\n\n";
    Object.entries(cart).forEach(([id, qty]) => {
      const product = products.find(p => p.id === id);
      if (product) {
        message += `- ${product.name} (الكمية: ${qty})\n`;
      }
    });
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/213773250060?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-[100dvh] bg-background text-foreground font-sans relative pb-32 selection:bg-primary/20 selection:text-primary-foreground">
      <Header cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />
      
      <main className="container mx-auto px-4 py-10 max-w-7xl">
        <div className="mb-10 flex flex-col items-center text-center">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-black text-secondary mb-4 tracking-tight"
          >
            تسوق منتجاتنا
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.2 }}
            className="h-1.5 w-24 bg-primary rounded-full"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-5 text-muted-foreground max-w-lg font-medium"
          >
            تصفح مجموعتنا المختارة بعناية لتلبية جميع احتياجاتك في مجال العناية والتجميل. من العناية إلى الحاجة.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 lg:gap-8">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAdd={() => addToCart(product.id)}
              cartQty={cart[product.id] || 0}
            />
          ))}
        </div>
      </main>

      <FloatingWhatsApp 
        cartCount={cartCount} 
        onClick={handleOrder} 
      />

      <CartPanel 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        products={products}
        onAdd={addToCart}
        onRemove={removeFromCart}
        onDelete={deleteFromCart}
        onClear={clearCart}
        onOrder={handleOrder}
      />
    </div>
  );
}

import { Product } from '@/data/products';
import { Plus, Check, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductCard({ 
  product, 
  onAdd, 
  cartQty 
}: { 
  product: Product, 
  onAdd: () => void, 
  cartQty: number 
}) {
  return (
    <motion.div 
      className="bg-card text-card-foreground rounded-2xl overflow-hidden shadow-sm border border-card-border hover:shadow-xl hover:border-primary/50 transition-all duration-300 group flex flex-col h-full"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="aspect-square w-full overflow-hidden bg-white relative p-4 flex items-center justify-center border-b border-card-border/50">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 drop-shadow-md"
          loading="lazy"
        />
        {cartQty > 0 && (
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="absolute top-3 right-3 bg-secondary text-secondary-foreground text-xs font-bold px-2.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 border border-white/20"
          >
            <Check className="w-3.5 h-3.5 text-primary" />
            <span>في السلة ({cartQty})</span>
          </motion.div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1 gap-4 justify-between bg-card">
        <h3 className="font-bold text-sm md:text-base leading-snug line-clamp-2 text-center text-secondary">
          {product.name}
        </h3>
        
        <button 
          onClick={onAdd}
          className={`w-full py-2.5 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all active:scale-95 ${
            cartQty > 0 
              ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/20 shadow-lg' 
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/90'
          }`}
        >
          {cartQty > 0 ? (
            <>
              <Plus className="w-4 h-4" />
              <span>إضافة المزيد</span>
            </>
          ) : (
            <>
              <ShoppingCart className="w-4 h-4" />
              <span>أضف للطلب</span>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}

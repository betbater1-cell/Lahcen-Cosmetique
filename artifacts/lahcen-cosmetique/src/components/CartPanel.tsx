import { X, Trash2, Plus, Minus, ShoppingBag, ShoppingCart } from 'lucide-react';
import { Product } from '@/data/products';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef } from 'react';

export default function CartPanel({
  isOpen,
  onClose,
  cart,
  products,
  onAdd,
  onRemove,
  onDelete,
  onClear,
  onOrder
}: {
  isOpen: boolean,
  onClose: () => void,
  cart: Record<string, number>,
  products: Product[],
  onAdd: (id: string) => void,
  onRemove: (id: string) => void,
  onDelete: (id: string) => void,
  onClear: () => void,
  onOrder: () => void
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Close on Escape and trap focus
  useEffect(() => {
    if (!isOpen) return;
    // Focus the close button when panel opens
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          )
        ).filter(el => el.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) { e.preventDefault(); last.focus(); }
        } else {
          if (document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const cartItems = Object.entries(cart).map(([id, qty]) => {
    return {
      product: products.find(p => p.id === id)!,
      qty
    };
  }).filter(item => item.product);

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            className="fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div 
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-panel-title"
            className="fixed top-0 bottom-0 right-0 w-full sm:w-[420px] bg-card text-card-foreground z-50 shadow-2xl flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className="p-5 border-b border-border flex items-center justify-between bg-secondary text-secondary-foreground shadow-sm z-10">
              <h2 id="cart-panel-title" className="text-xl font-bold flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <span>سلة المشتريات</span>
                {totalItems > 0 && (
                  <span className="bg-primary text-primary-foreground text-xs px-2.5 py-0.5 rounded-full font-bold">
                    {totalItems}
                  </span>
                )}
              </h2>
              <button 
                ref={closeBtnRef}
                onClick={onClose}
                aria-label="إغلاق سلة المشتريات"
                className="p-2 hover:bg-white/10 rounded-full transition-colors bg-white/5 border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 bg-muted/30">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-5">
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-sm border border-border"
                  >
                    <ShoppingBag className="w-12 h-12 text-primary opacity-50" />
                  </motion.div>
                  <p className="text-xl font-bold text-secondary">السلة فارغة</p>
                  <p className="text-sm text-center max-w-[200px]">
                    لم تقم بإضافة أي منتجات إلى سلتك بعد.
                  </p>
                  <button 
                    onClick={onClose}
                    className="mt-4 px-8 py-3 bg-primary text-primary-foreground rounded-full font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform"
                  >
                    تصفح المنتجات
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="flex justify-end mb-2">
                    <button 
                      onClick={onClear}
                      className="text-sm text-destructive hover:bg-destructive/10 px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-medium transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>إفراغ السلة</span>
                    </button>
                  </div>
                  
                  {cartItems.map((item) => (
                    <motion.div 
                      key={item.product.id} 
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex gap-4 p-3 border border-border rounded-2xl bg-card shadow-sm hover:border-primary/30 transition-colors group"
                    >
                      <div className="w-24 h-24 bg-white rounded-xl overflow-hidden border border-border/50 shrink-0 p-1">
                        <img 
                          src={item.product.image} 
                          alt={item.product.name} 
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <h3 className="font-bold text-sm leading-tight text-secondary line-clamp-2">
                          {item.product.name}
                        </h3>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-1 bg-muted rounded-lg p-1 border border-border/50">
                            <button 
                              onClick={() => onRemove(item.product.id)}
                              aria-label={`تقليل كمية ${item.product.name}`}
                              className="p-1.5 hover:bg-background rounded-md transition-colors text-secondary shadow-sm"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-bold text-sm w-6 text-center select-none" aria-live="polite">{item.qty}</span>
                            <button 
                              onClick={() => onAdd(item.product.id)}
                              aria-label={`زيادة كمية ${item.product.name}`}
                              className="p-1.5 hover:bg-background rounded-md transition-colors text-secondary shadow-sm"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <button 
                            onClick={() => onDelete(item.product.id)}
                            aria-label={`إزالة ${item.product.name} من السلة`}
                            className="p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-5 border-t border-border bg-card shadow-[0_-10px_20px_-10px_rgba(0,0,0,0.05)] z-10">
                <button 
                  onClick={onOrder}
                  className="w-full py-4 bg-[#25D366] hover:bg-[#1ebd5a] text-white rounded-xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg shadow-[#25D366]/20 transition-transform active:scale-[0.98]"
                >
                  <ShoppingCart className="w-5 h-5 drop-shadow-sm" />
                  <span>تأكيد الطلب عبر الواتساب</span>
                </button>
                <p className="text-center text-xs font-medium text-muted-foreground mt-4 flex items-center justify-center gap-1.5">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#25D366]"></span>
                  سيتم تحويلك إلى واتساب لإرسال تفاصيل طلبك
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

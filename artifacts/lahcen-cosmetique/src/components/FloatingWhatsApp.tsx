import { ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingWhatsApp({ cartCount, onClick }: { cartCount: number, onClick: () => void }) {
  return (
    <motion.button 
      className="fixed bottom-6 left-6 right-6 md:right-auto md:left-8 md:bottom-8 z-40 bg-[#25D366] hover:bg-[#1ebd5a] text-white py-3.5 px-6 rounded-full shadow-2xl flex items-center justify-center gap-3 transition-colors animate-pulse-subtle border-2 border-[#25D366]/50 md:w-auto"
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.05 }}
    >
      <ShoppingCart className="w-6 h-6 drop-shadow-md" />
      <span className="font-bold text-lg md:text-xl drop-shadow-md">🛒 طلب عبر الواتساب</span>
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground text-sm font-bold w-7 h-7 rounded-full flex items-center justify-center border-2 border-white shadow-lg"
          >
            {cartCount}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

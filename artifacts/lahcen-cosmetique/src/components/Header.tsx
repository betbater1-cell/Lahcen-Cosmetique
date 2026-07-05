import logoImg from '@assets/1783267963850_1783271480408.jpg';
import { Phone, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header({ cartCount, onOpenCart }: { cartCount: number, onOpenCart: () => void }) {
  return (
    <header className="bg-secondary text-secondary-foreground shadow-xl sticky top-0 z-30">
      <div className="container mx-auto px-4 py-3 md:py-4 flex items-center justify-between max-w-6xl">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="relative">
            <div className="absolute inset-0 rounded-full border-2 border-primary animate-pulse-subtle"></div>
            <img 
              src={logoImg} 
              alt="Lahcen Cosmetique Logo" 
              className="w-14 h-14 md:w-16 md:h-16 rounded-full object-cover relative z-10 border-2 border-transparent bg-white"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h1 className="text-xl md:text-2xl font-black tracking-tight" dir="ltr" style={{ textAlign: 'left' }}>
              Lahcen Cosmetique
            </h1>
            <p className="text-xs md:text-sm text-primary italic font-medium" dir="ltr" style={{ textAlign: 'left' }}>
              Du soin au besoin
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <div className="hidden sm:flex flex-col items-end text-white/90">
            <span className="text-[10px] uppercase tracking-wider text-primary font-bold">اتصل بنا</span>
            <a href="tel:0773250060" className="flex items-center gap-1.5 text-lg font-bold hover:text-primary transition-colors">
              <Phone className="w-4 h-4 text-primary" />
              <span dir="ltr">0773 25 00 60</span>
            </a>
          </div>

          <motion.button 
            onClick={onOpenCart}
            className="relative p-3 bg-white/5 rounded-full hover:bg-primary/20 transition-colors border border-white/10"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ShoppingBag className="w-5 h-5 md:w-6 md:h-6 text-white" />
            {cartCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1.5 -right-1.5 bg-primary text-primary-foreground text-xs font-bold w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center shadow-lg border-2 border-secondary"
              >
                {cartCount}
              </motion.span>
            )}
          </motion.button>
        </div>
      </div>
    </header>
  );
}

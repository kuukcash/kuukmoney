import { motion } from 'framer-motion';
import { Coins, DollarSign } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';

export function Header() {
  const { profile } = useAuth();
  const { t, isRTL } = useLanguage();

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat(isRTL ? 'ar-EG' : 'en-US').format(num);
  };

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat(isRTL ? 'ar-EG' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 4,
    }).format(num);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-xl safe-area-pt">
      <div className="flex items-center justify-between h-14 px-4 max-w-lg mx-auto">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold gradient-text"
        >
          KUUK
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary">
            <Coins className="w-4 h-4 text-warning" />
            <span className="text-sm font-semibold">
              {formatNumber(profile?.coins ?? 0)}
            </span>
          </div>
          
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary">
            <DollarSign className="w-4 h-4 text-success" />
            <span className="text-sm font-semibold">
              {formatCurrency(profile?.usd ?? 0)}
            </span>
          </div>
        </motion.div>
      </div>
    </header>
  );
}

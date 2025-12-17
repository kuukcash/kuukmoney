import { Home, ArrowLeftRight, Wallet, Settings } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { soundEffects } from '@/lib/sounds';
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/', icon: Home, labelKey: 'home' as const },
  { path: '/exchange', icon: ArrowLeftRight, labelKey: 'exchange' as const },
  { path: '/withdraw', icon: Wallet, labelKey: 'withdraw' as const },
  { path: '/settings', icon: Settings, labelKey: 'settings' as const },
];

export function BottomNav() {
  const location = useLocation();
  const { t } = useLanguage();

  const handleNavClick = () => {
    soundEffects.playNav();
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-xl safe-area-pb">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={handleNavClick}
              className={cn(
                "relative flex flex-col items-center justify-center flex-1 h-full px-2 transition-colors",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-x-2 top-0 h-0.5 bg-primary rounded-full"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              <motion.div
                initial={false}
                animate={{ scale: isActive ? 1.1 : 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                <Icon className="w-5 h-5 mb-1" />
              </motion.div>
              <span className="text-[10px] font-medium">
                {t.nav[item.labelKey]}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

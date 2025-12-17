import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { soundEffects } from '@/lib/sounds';

interface FlyingCoin {
  id: number;
  x: number;
  y: number;
}

export function CoinButton() {
  const { addCoins } = useAuth();
  const { t } = useLanguage();
  const [isPressed, setIsPressed] = useState(false);
  const [isCooldown, setIsCooldown] = useState(false);
  const [flyingCoins, setFlyingCoins] = useState<FlyingCoin[]>([]);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const coinIdRef = useRef(0);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleTap = useCallback(async (e: React.MouseEvent<HTMLButtonElement> | React.TouchEvent<HTMLButtonElement>) => {
    if (isCooldown) return;

    // Play coin sound immediately for responsiveness
    soundEffects.playCoinTap();

    setIsCooldown(true);
    setIsPressed(true);

    // Get click position for ripple
    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      let clientX: number, clientY: number;
      if ('touches' in e) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else {
        clientX = e.clientX;
        clientY = e.clientY;
      }
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      // Add ripple
      const rippleId = coinIdRef.current++;
      setRipples(prev => [...prev, { id: rippleId, x, y }]);
      setTimeout(() => {
        setRipples(prev => prev.filter(r => r.id !== rippleId));
      }, 600);

      // Add flying coin
      const coinId = coinIdRef.current++;
      setFlyingCoins(prev => [...prev, { id: coinId, x, y }]);
      setTimeout(() => {
        setFlyingCoins(prev => prev.filter(c => c.id !== coinId));
      }, 600);
    }

    // Add coins
    await addCoins(1);

    setTimeout(() => setIsPressed(false), 100);
    setTimeout(() => setIsCooldown(false), 300);
  }, [isCooldown, addCoins]);

  return (
    <div className="relative flex flex-col items-center gap-6">
      <motion.button
        ref={buttonRef}
        onClick={handleTap}
        onTouchStart={handleTap}
        disabled={isCooldown}
        className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full tap-button glow-coin overflow-hidden focus:outline-none focus-ring"
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: isPressed 
            ? '0 0 60px hsl(45 100% 51% / 0.8)' 
            : '0 0 40px hsl(45 100% 51% / 0.5)',
        }}
      >
        {/* Ripple effects */}
        <AnimatePresence>
          {ripples.map(ripple => (
            <motion.div
              key={ripple.id}
              className="absolute w-4 h-4 bg-primary-foreground/30 rounded-full"
              style={{ left: ripple.x - 8, top: ripple.y - 8 }}
              initial={{ scale: 0, opacity: 0.5 }}
              animate={{ scale: 10, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            />
          ))}
        </AnimatePresence>

        {/* Coin icon */}
        <div className="relative z-10 flex items-center justify-center w-full h-full">
          <svg
            viewBox="0 0 100 100"
            className="w-24 h-24 sm:w-32 sm:h-32"
            fill="none"
          >
            {/* Outer ring */}
            <circle
              cx="50"
              cy="50"
              r="46"
              stroke="hsl(32 100% 30%)"
              strokeWidth="4"
              fill="none"
            />
            {/* Inner circle */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="hsl(45 100% 55%)"
              stroke="hsl(38 100% 45%)"
              strokeWidth="3"
            />
            {/* K letter */}
            <text
              x="50"
              y="58"
              textAnchor="middle"
              fontSize="36"
              fontWeight="bold"
              fill="hsl(32 100% 25%)"
              fontFamily="Inter, sans-serif"
            >
              K
            </text>
            {/* Shine effect */}
            <ellipse
              cx="38"
              cy="35"
              rx="12"
              ry="8"
              fill="hsl(45 100% 75% / 0.4)"
              transform="rotate(-30 38 35)"
            />
          </svg>
        </div>

        {/* Flying coins */}
        <AnimatePresence>
          {flyingCoins.map(coin => (
            <motion.div
              key={coin.id}
              className="absolute w-8 h-8 pointer-events-none"
              style={{ left: coin.x - 16, top: coin.y - 16 }}
              initial={{ y: 0, scale: 1, opacity: 1 }}
              animate={{ y: -120, scale: 0.5, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle cx="50" cy="50" r="45" fill="hsl(45 100% 55%)" />
                <text
                  x="50"
                  y="58"
                  textAnchor="middle"
                  fontSize="32"
                  fontWeight="bold"
                  fill="hsl(32 100% 25%)"
                >
                  K
                </text>
              </svg>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-muted-foreground text-sm font-medium"
      >
        {isCooldown ? t.home.cooldown : t.home.tapCoin}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-xs text-muted-foreground/70"
      >
        {t.home.rate}
      </motion.p>
    </div>
  );
}

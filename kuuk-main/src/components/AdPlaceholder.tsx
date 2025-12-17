import { motion } from 'framer-motion';

interface AdPlaceholderProps {
  type: 'banner' | 'native' | 'interstitial';
  className?: string;
}

export function AdPlaceholder({ type, className = '' }: AdPlaceholderProps) {
  const sizes = {
    banner: 'h-16',
    native: 'h-24',
    interstitial: 'h-64',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`
        ${sizes[type]} 
        ${className}
        w-full rounded-xl border-2 border-dashed border-border bg-muted/30
        flex items-center justify-center
      `}
    >
      <span className="text-xs text-muted-foreground font-medium">
        Ad Space ({type})
      </span>
    </motion.div>
  );
}

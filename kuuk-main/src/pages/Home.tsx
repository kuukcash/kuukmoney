import { motion } from 'framer-motion';
import { CoinButton } from '@/components/CoinButton';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { AppLayout } from '@/components/layout/AppLayout';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
            {t.home.tapToEarn}
          </h1>
        </motion.div>

        <CoinButton />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-full max-w-sm mt-12 space-y-4"
        >
          <AdPlaceholder type="banner" />
          <AdPlaceholder type="native" />
        </motion.div>
      </div>
    </AppLayout>
  );
}

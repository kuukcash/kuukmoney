import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Loader2, History } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AppLayout } from '@/components/layout/AppLayout';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { soundEffects } from '@/lib/sounds';

const CONVERSION_RATE = 0.00001; // 1000 coins = $0.01

interface ExchangeRecord {
  id: string;
  coins_exchanged: number;
  usd_received: number;
  created_at: string;
}

export default function Exchange() {
  const [coins, setCoins] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<ExchangeRecord[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  
  const { profile, user, refreshProfile } = useAuth();
  const { t, isRTL } = useLanguage();
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      fetchHistory();
    }
  }, [user]);

  const fetchHistory = async () => {
    if (!user) return;
    
    const { data, error } = await supabase
      .from('exchange_history')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(10);

    if (!error && data) {
      setHistory(data);
    }
    setLoadingHistory(false);
  };

  const coinsNum = parseInt(coins) || 0;
  const usdPreview = coinsNum * CONVERSION_RATE;

  const handleExchange = async () => {
    if (!user || !profile) return;
    
    if (coinsNum < 1000) {
      soundEffects.playError();
      toast({
        variant: 'destructive',
        title: t.common.error,
        description: t.exchange.minCoins,
      });
      return;
    }

    if (coinsNum > profile.coins) {
      soundEffects.playError();
      toast({
        variant: 'destructive',
        title: t.common.error,
        description: t.exchange.notEnoughCoins,
      });
      return;
    }

    setLoading(true);

    try {
      const newCoins = profile.coins - coinsNum;
      const newUsd = profile.usd + usdPreview;

      // Update profile
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ coins: newCoins, usd: newUsd })
        .eq('id', user.id);

      if (updateError) throw updateError;

      // Insert exchange record
      const { error: insertError } = await supabase
        .from('exchange_history')
        .insert({
          user_id: user.id,
          coins_exchanged: coinsNum,
          usd_received: usdPreview,
        });

      if (insertError) throw insertError;

      await refreshProfile();
      await fetchHistory();
      
      setCoins('');
      soundEffects.playSuccess();
      toast({
        title: t.common.success,
        description: t.exchange.success,
      });
    } catch {
      soundEffects.playError();
      toast({
        variant: 'destructive',
        title: t.common.error,
        description: t.common.error,
      });
    } finally {
      setLoading(false);
    }
  };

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

  const formatDate = (dateStr: string) => {
    return new Intl.DateTimeFormat(isRTL ? 'ar-EG' : 'en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(dateStr));
  };

  return (
    <AppLayout>
      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-2xl font-bold mb-1">{t.exchange.title}</h1>
          <p className="text-muted-foreground text-sm">{t.exchange.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-6 space-y-6"
        >
          <div className="space-y-2">
            <Label htmlFor="coins" className="text-sm font-medium">
              {t.exchange.coinsToExchange}
            </Label>
            <Input
              id="coins"
              type="number"
              value={coins}
              onChange={(e) => setCoins(e.target.value)}
              placeholder="1000"
              min="1000"
              max={profile?.coins || 0}
            />
            <p className="text-xs text-muted-foreground">
              {t.home.coins}: {formatNumber(profile?.coins ?? 0)}
            </p>
          </div>

          <div className="flex justify-center">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <ArrowDown className="w-5 h-5 text-primary" />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">{t.exchange.youWillReceive}</Label>
            <div className="h-12 rounded-xl bg-secondary flex items-center justify-center">
              <span className="text-xl font-bold text-success">
                {formatCurrency(usdPreview)}
              </span>
            </div>
          </div>

          <Button
            onClick={handleExchange}
            variant="hero"
            size="lg"
            className="w-full"
            disabled={loading || coinsNum < 1000}
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              t.exchange.exchange
            )}
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            {t.exchange.minCoins}
          </p>
        </motion.div>

        <AdPlaceholder type="native" />

        {/* History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-muted-foreground" />
            <h2 className="font-semibold">{t.exchange.history}</h2>
          </div>

          {loadingHistory ? (
            <div className="flex justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
            </div>
          ) : history.length === 0 ? (
            <p className="text-center text-muted-foreground py-8 text-sm">
              {t.exchange.noHistory}
            </p>
          ) : (
            <div className="space-y-2">
              {history.map((record) => (
                <motion.div
                  key={record.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glass-card rounded-xl p-4 flex items-center justify-between"
                >
                  <div>
                    <p className="font-medium">
                      {formatNumber(record.coins_exchanged)} {t.exchange.exchanged}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(record.created_at)}
                    </p>
                  </div>
                  <p className="font-semibold text-success">
                    +{formatCurrency(record.usd_received)}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </AppLayout>
  );
}

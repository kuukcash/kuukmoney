import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2, History, Mail, DollarSign, CheckCircle, Clock, XCircle } from 'lucide-react';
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
import { z } from 'zod';

const emailSchema = z.string().email();

interface WithdrawRecord {
  id: string;
  amount: number;
  paypal_email: string;
  status: string;
  created_at: string;
}

export default function Withdraw() {
  const [amount, setAmount] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<WithdrawRecord[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  
  const { profile, user, refreshProfile } = useAuth();
  const { t, isRTL } = useLanguage();
  const { toast } = useToast();

  useEffect(() => {
    if (profile?.paypal_email) {
      setEmail(profile.paypal_email);
    }
  }, [profile?.paypal_email]);

  useEffect(() => {
    if (user) {
      fetchHistory();
    }
  }, [user]);

  const fetchHistory = async () => {
    if (!user) return;
    
    const { data, error } = await supabase
      .from('withdraw_history')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(10);

    if (!error && data) {
      setHistory(data);
    }
    setLoadingHistory(false);
  };

  const amountNum = parseFloat(amount) || 0;
  const isValidEmail = emailSchema.safeParse(email).success;

  const handleWithdraw = async () => {
    if (!user || !profile) return;

    if (amountNum < 10) {
      soundEffects.playError();
      toast({
        variant: 'destructive',
        title: t.common.error,
        description: t.withdraw.minAmount,
      });
      return;
    }

    if (!isValidEmail) {
      soundEffects.playError();
      toast({
        variant: 'destructive',
        title: t.common.error,
        description: t.withdraw.invalidEmail,
      });
      return;
    }

    if (amountNum > profile.usd) {
      soundEffects.playError();
      toast({
        variant: 'destructive',
        title: t.common.error,
        description: t.withdraw.notEnoughBalance,
      });
      return;
    }

    setLoading(true);

    try {
      const newUsd = profile.usd - amountNum;

      // Update profile
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ usd: newUsd, paypal_email: email })
        .eq('id', user.id);

      if (updateError) throw updateError;

      // Insert withdraw record
      const { error: insertError } = await supabase
        .from('withdraw_history')
        .insert({
          user_id: user.id,
          amount: amountNum,
          paypal_email: email,
          status: 'pending',
        });

      if (insertError) throw insertError;

      await refreshProfile();
      await fetchHistory();
      
      setAmount('');
      soundEffects.playSuccess();
      toast({
        title: t.common.success,
        description: t.withdraw.success,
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

  const handleWithdrawAll = () => {
    if (profile?.usd) {
      setAmount(profile.usd.toString());
    }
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-destructive" />;
      default:
        return <Clock className="w-4 h-4 text-warning" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return t.withdraw.completed;
      case 'failed':
        return t.withdraw.failed;
      default:
        return t.withdraw.pending;
    }
  };

  return (
    <AppLayout>
      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-2xl font-bold mb-1">{t.withdraw.title}</h1>
          <p className="text-muted-foreground text-sm">{t.withdraw.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-6 space-y-5"
        >
          <div className="space-y-2">
            <Label htmlFor="amount" className="text-sm font-medium">
              {t.withdraw.amount}
            </Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="10.00"
                min="10"
                step="0.01"
                className="pl-10"
              />
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                {t.home.usd}: {formatCurrency(profile?.usd ?? 0)}
              </p>
              <button
                type="button"
                onClick={handleWithdrawAll}
                className="text-xs text-primary hover:underline font-medium"
              >
                {t.withdraw.withdrawAll}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">
              {t.withdraw.paypalEmail}
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="pl-10"
              />
            </div>
          </div>

          <Button
            onClick={handleWithdraw}
            variant="hero"
            size="lg"
            className="w-full"
            disabled={loading || amountNum < 10 || !isValidEmail}
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              t.withdraw.withdraw
            )}
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            {t.withdraw.minAmount}
          </p>
        </motion.div>

        {/* History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-muted-foreground" />
            <h2 className="font-semibold">{t.withdraw.history}</h2>
          </div>

          {loadingHistory ? (
            <div className="flex justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
            </div>
          ) : history.length === 0 ? (
            <p className="text-center text-muted-foreground py-8 text-sm">
              {t.withdraw.noHistory}
            </p>
          ) : (
            <div className="space-y-2">
              {history.map((record) => (
                <motion.div
                  key={record.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glass-card rounded-xl p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-semibold">{formatCurrency(record.amount)}</p>
                    <div className="flex items-center gap-1.5">
                      {getStatusIcon(record.status)}
                      <span className="text-xs font-medium">
                        {getStatusText(record.status)}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{record.paypal_email}</span>
                    <span>{formatDate(record.created_at)}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        <AdPlaceholder type="banner" />
      </div>
    </AppLayout>
  );
}

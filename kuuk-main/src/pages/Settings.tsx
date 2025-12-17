import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  User, Lock, Mail, Sun, Moon, Globe, LogOut, 
  Loader2, Save, ChevronRight, Volume2, VolumeX
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { AppLayout } from '@/components/layout/AppLayout';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { soundEffects } from '@/lib/sounds';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { z } from 'zod';

const emailSchema = z.string().email();

export default function Settings() {
  const [paypalEmail, setPaypalEmail] = useState('');
  const [savingPaypal, setSavingPaypal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [updatingPassword, setUpdatingPassword] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(soundEffects.isEnabled());
  
  const { profile, signOut, updateProfile } = useAuth();
  const { theme, setTheme } = useTheme();
  const { t, lang, setLang } = useLanguage();
  const { toast } = useToast();
  const navigate = useNavigate();

  useState(() => {
    if (profile?.paypal_email) {
      setPaypalEmail(profile.paypal_email);
    }
  });

  const handleSavePaypal = async () => {
    if (!emailSchema.safeParse(paypalEmail).success) {
      toast({
        variant: 'destructive',
        title: t.common.error,
        description: t.withdraw.invalidEmail,
      });
      return;
    }

    setSavingPaypal(true);
    const { error } = await updateProfile({ paypal_email: paypalEmail });
    setSavingPaypal(false);

    if (error) {
      toast({
        variant: 'destructive',
        title: t.common.error,
        description: error.message,
      });
    } else {
      toast({
        title: t.common.success,
        description: t.settings.paypalSaved,
      });
    }
  };

  const handleUpdatePassword = async () => {
    if (newPassword.length < 6) {
      toast({
        variant: 'destructive',
        title: t.common.error,
        description: t.auth.passwordStrength,
      });
      return;
    }

    if (newPassword !== confirmNewPassword) {
      toast({
        variant: 'destructive',
        title: t.common.error,
        description: t.auth.passwordsMatch,
      });
      return;
    }

    setUpdatingPassword(true);
    
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    setUpdatingPassword(false);

    if (error) {
      toast({
        variant: 'destructive',
        title: t.common.error,
        description: error.message,
      });
    } else {
      toast({
        title: t.common.success,
        description: t.settings.passwordUpdated,
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
    }
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/auth');
  };

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'ar' : 'en');
  };

  return (
    <AppLayout>
      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-2xl font-bold">{t.settings.title}</h1>
        </motion.div>

        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-5 space-y-4"
        >
          <h2 className="font-semibold flex items-center gap-2">
            <User className="w-5 h-5" />
            {t.settings.profile}
          </h2>

          <div className="space-y-2">
            <Label className="text-sm text-muted-foreground">
              {t.settings.username}
            </Label>
            <div className="h-12 rounded-xl bg-secondary flex items-center px-4">
              <span className="font-medium">{profile?.username || '—'}</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="paypal" className="text-sm text-muted-foreground">
              {t.settings.paypalEmail}
            </Label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="paypal"
                  type="email"
                  value={paypalEmail}
                  onChange={(e) => setPaypalEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="pl-10"
                />
              </div>
              <Button
                onClick={handleSavePaypal}
                disabled={savingPaypal}
                size="icon"
              >
                {savingPaypal ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Password Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass-card rounded-2xl p-5 space-y-4"
        >
          <h2 className="font-semibold flex items-center gap-2">
            <Lock className="w-5 h-5" />
            {t.settings.changePassword}
          </h2>

          <div className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="newPassword" className="text-sm text-muted-foreground">
                {t.settings.newPassword}
              </Label>
              <Input
                id="newPassword"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmNewPassword" className="text-sm text-muted-foreground">
                {t.settings.confirmNewPassword}
              </Label>
              <Input
                id="confirmNewPassword"
                type="password"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            <Button
              onClick={handleUpdatePassword}
              disabled={updatingPassword || !newPassword || !confirmNewPassword}
              className="w-full"
            >
              {updatingPassword ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                t.settings.updatePassword
              )}
            </Button>
          </div>
        </motion.div>

        {/* Appearance Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-2xl p-5 space-y-4"
        >
          <h2 className="font-semibold">{t.settings.appearance}</h2>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {theme === 'light' ? (
                <Sun className="w-5 h-5 text-warning" />
              ) : (
                <Moon className="w-5 h-5 text-primary" />
              )}
              <span>{t.settings.theme}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {theme === 'light' ? t.settings.light : t.settings.dark}
              </span>
              <Switch
                checked={theme === 'dark'}
                onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {soundEnabled ? (
                <Volume2 className="w-5 h-5 text-primary" />
              ) : (
                <VolumeX className="w-5 h-5 text-muted-foreground" />
              )}
              <span>Sound Effects</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {soundEnabled ? 'On' : 'Off'}
              </span>
              <Switch
                checked={soundEnabled}
                onCheckedChange={(checked) => {
                  setSoundEnabled(checked);
                  soundEffects.setEnabled(checked);
                  if (checked) soundEffects.playClick();
                }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5" />
              <span>{t.settings.language}</span>
            </div>
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <span className="text-sm font-medium">
                {lang === 'en' ? t.settings.english : t.settings.arabic}
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        <AdPlaceholder type="banner" />

        {/* Logout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="lg" className="w-full">
                <LogOut className="w-5 h-5 mr-2" />
                {t.settings.logout}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>{t.settings.logout}</AlertDialogTitle>
                <AlertDialogDescription>
                  {t.settings.logoutConfirm}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{t.common.cancel}</AlertDialogCancel>
                <AlertDialogAction onClick={handleLogout}>
                  {t.settings.logout}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </motion.div>

        {/* Version */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center text-xs text-muted-foreground py-4"
        >
          {t.settings.version}
        </motion.p>
      </div>
    </AppLayout>
  );
}

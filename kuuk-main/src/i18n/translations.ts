export type Language = 'en' | 'ar';

export const translations: Record<Language, TranslationContent> = {
  en: {
    auth: {
      login: 'Login',
      signup: 'Sign Up',
      username: 'Username',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      loginTitle: 'Welcome Back',
      signupTitle: 'Create Account',
      loginSubtitle: 'Login to continue earning',
      signupSubtitle: 'Start your earning journey',
      noAccount: "Don't have an account?",
      hasAccount: 'Already have an account?',
      passwordStrength: 'Password must be at least 6 characters',
      passwordsMatch: 'Passwords must match',
      invalidCredentials: 'Invalid username or password',
      userExists: 'Username already exists',
      signupSuccess: 'Account created successfully!',
      loginSuccess: 'Welcome back!',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
    },
    nav: {
      home: 'Home',
      exchange: 'Exchange',
      withdraw: 'Withdraw',
      settings: 'Settings',
    },
    home: {
      tapToEarn: 'Tap to Earn',
      coins: 'Coins',
      usd: 'USD',
      rate: '1,000 coins = $0.01',
      tapCoin: 'Tap the coin!',
      cooldown: 'Cooldown...',
    },
    exchange: {
      title: 'Exchange Coins',
      subtitle: 'Convert your coins to USD',
      coinsToExchange: 'Coins to Exchange',
      youWillReceive: 'You will receive',
      exchange: 'Exchange',
      minCoins: 'Minimum 1,000 coins required',
      notEnoughCoins: 'Not enough coins',
      success: 'Exchange successful!',
      history: 'Exchange History',
      noHistory: 'No exchange history yet',
      exchanged: 'exchanged',
      received: 'received',
    },
    withdraw: {
      title: 'Withdraw Funds',
      subtitle: 'Withdraw to your PayPal account',
      amount: 'Amount (USD)',
      paypalEmail: 'PayPal Email',
      withdraw: 'Withdraw',
      withdrawAll: 'Withdraw Full Balance',
      minAmount: 'Minimum withdrawal is $10',
      invalidEmail: 'Please enter a valid email',
      notEnoughBalance: 'Insufficient balance',
      success: 'Withdrawal request submitted!',
      history: 'Withdrawal History',
      noHistory: 'No withdrawal history yet',
      pending: 'Pending',
      completed: 'Completed',
      failed: 'Failed',
    },
    settings: {
      title: 'Settings',
      profile: 'Profile',
      username: 'Username',
      changePassword: 'Change Password',
      currentPassword: 'Current Password',
      newPassword: 'New Password',
      confirmNewPassword: 'Confirm New Password',
      updatePassword: 'Update Password',
      paypalEmail: 'PayPal Email',
      savePaypal: 'Save PayPal',
      appearance: 'Appearance',
      theme: 'Theme',
      light: 'Light',
      dark: 'Dark',
      language: 'Language',
      english: 'English',
      arabic: 'العربية',
      logout: 'Logout',
      logoutConfirm: 'Are you sure you want to logout?',
      version: 'KUUK — Version 3.0',
      passwordUpdated: 'Password updated successfully',
      paypalSaved: 'PayPal email saved',
    },
    common: {
      loading: 'Loading...',
      error: 'An error occurred',
      success: 'Success',
      cancel: 'Cancel',
      confirm: 'Confirm',
      save: 'Save',
      back: 'Back',
    },
  },
  ar: {
    auth: {
      login: 'تسجيل الدخول',
      signup: 'إنشاء حساب',
      username: 'اسم المستخدم',
      password: 'كلمة المرور',
      confirmPassword: 'تأكيد كلمة المرور',
      loginTitle: 'مرحباً بعودتك',
      signupTitle: 'إنشاء حساب جديد',
      loginSubtitle: 'سجل دخولك للمتابعة',
      signupSubtitle: 'ابدأ رحلة الربح',
      noAccount: 'ليس لديك حساب؟',
      hasAccount: 'لديك حساب بالفعل؟',
      passwordStrength: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل',
      passwordsMatch: 'كلمات المرور يجب أن تتطابق',
      invalidCredentials: 'اسم المستخدم أو كلمة المرور غير صحيحة',
      userExists: 'اسم المستخدم موجود بالفعل',
      signupSuccess: 'تم إنشاء الحساب بنجاح!',
      loginSuccess: 'مرحباً بعودتك!',
      showPassword: 'إظهار كلمة المرور',
      hidePassword: 'إخفاء كلمة المرور',
    },
    nav: {
      home: 'الرئيسية',
      exchange: 'التبادل',
      withdraw: 'السحب',
      settings: 'الإعدادات',
    },
    home: {
      tapToEarn: 'اضغط للربح',
      coins: 'العملات',
      usd: 'دولار',
      rate: '١٬٠٠٠ عملة = $٠٫٠١',
      tapCoin: 'اضغط على العملة!',
      cooldown: 'انتظر...',
    },
    exchange: {
      title: 'تبادل العملات',
      subtitle: 'حوّل عملاتك إلى دولارات',
      coinsToExchange: 'العملات للتبادل',
      youWillReceive: 'ستحصل على',
      exchange: 'تبادل',
      minCoins: 'الحد الأدنى ١٬٠٠٠ عملة',
      notEnoughCoins: 'عملات غير كافية',
      success: 'تم التبادل بنجاح!',
      history: 'سجل التبادل',
      noHistory: 'لا يوجد سجل تبادل',
      exchanged: 'تم تبادل',
      received: 'تم استلام',
    },
    withdraw: {
      title: 'سحب الأموال',
      subtitle: 'اسحب إلى حساب PayPal الخاص بك',
      amount: 'المبلغ (دولار)',
      paypalEmail: 'بريد PayPal',
      withdraw: 'سحب',
      withdrawAll: 'سحب الرصيد الكامل',
      minAmount: 'الحد الأدنى للسحب $١٠',
      invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح',
      notEnoughBalance: 'رصيد غير كافٍ',
      success: 'تم تقديم طلب السحب!',
      history: 'سجل السحب',
      noHistory: 'لا يوجد سجل سحب',
      pending: 'قيد الانتظار',
      completed: 'مكتمل',
      failed: 'فشل',
    },
    settings: {
      title: 'الإعدادات',
      profile: 'الملف الشخصي',
      username: 'اسم المستخدم',
      changePassword: 'تغيير كلمة المرور',
      currentPassword: 'كلمة المرور الحالية',
      newPassword: 'كلمة المرور الجديدة',
      confirmNewPassword: 'تأكيد كلمة المرور الجديدة',
      updatePassword: 'تحديث كلمة المرور',
      paypalEmail: 'بريد PayPal',
      savePaypal: 'حفظ PayPal',
      appearance: 'المظهر',
      theme: 'السمة',
      light: 'فاتح',
      dark: 'داكن',
      language: 'اللغة',
      english: 'English',
      arabic: 'العربية',
      logout: 'تسجيل الخروج',
      logoutConfirm: 'هل أنت متأكد من تسجيل الخروج؟',
      version: 'KUUK — الإصدار ٣٫٠',
      passwordUpdated: 'تم تحديث كلمة المرور بنجاح',
      paypalSaved: 'تم حفظ بريد PayPal',
    },
    common: {
      loading: 'جارٍ التحميل...',
      error: 'حدث خطأ',
      success: 'نجاح',
      cancel: 'إلغاء',
      confirm: 'تأكيد',
      save: 'حفظ',
      back: 'رجوع',
    },
  },
};

export interface TranslationContent {
  auth: {
    login: string;
    signup: string;
    username: string;
    password: string;
    confirmPassword: string;
    loginTitle: string;
    signupTitle: string;
    loginSubtitle: string;
    signupSubtitle: string;
    noAccount: string;
    hasAccount: string;
    passwordStrength: string;
    passwordsMatch: string;
    invalidCredentials: string;
    userExists: string;
    signupSuccess: string;
    loginSuccess: string;
    showPassword: string;
    hidePassword: string;
  };
  nav: {
    home: string;
    exchange: string;
    withdraw: string;
    settings: string;
  };
  home: {
    tapToEarn: string;
    coins: string;
    usd: string;
    rate: string;
    tapCoin: string;
    cooldown: string;
  };
  exchange: {
    title: string;
    subtitle: string;
    coinsToExchange: string;
    youWillReceive: string;
    exchange: string;
    minCoins: string;
    notEnoughCoins: string;
    success: string;
    history: string;
    noHistory: string;
    exchanged: string;
    received: string;
  };
  withdraw: {
    title: string;
    subtitle: string;
    amount: string;
    paypalEmail: string;
    withdraw: string;
    withdrawAll: string;
    minAmount: string;
    invalidEmail: string;
    notEnoughBalance: string;
    success: string;
    history: string;
    noHistory: string;
    pending: string;
    completed: string;
    failed: string;
  };
  settings: {
    title: string;
    profile: string;
    username: string;
    changePassword: string;
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
    updatePassword: string;
    paypalEmail: string;
    savePaypal: string;
    appearance: string;
    theme: string;
    light: string;
    dark: string;
    language: string;
    english: string;
    arabic: string;
    logout: string;
    logoutConfirm: string;
    version: string;
    passwordUpdated: string;
    paypalSaved: string;
  };
  common: {
    loading: string;
    error: string;
    success: string;
    cancel: string;
    confirm: string;
    save: string;
    back: string;
  };
}

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Translation keys type
export type TranslationKeys = {
  // Common
  common: {
    home: string;
    profile: string;
    settings: string;
    logout: string;
    login: string;
    signup: string;
    save: string;
    cancel: string;
    delete: string;
    edit: string;
    view: string;
    search: string;
    filter: string;
    loading: string;
    submit: string;
    back: string;
    next: string;
    confirm: string;
    close: string;
    yes: string;
    no: string;
    language: string;
    theme: string;
    notifications: string;
  };
  
  // User App
  user: {
    dashboard: string;
    credits: string;
    sapphires: string;
    videoCall: string;
    randomCall: string;
    liveStream: string;
    messages: string;
    games: string;
    marketplace: string;
    achievements: string;
    subscription: string;
    referrals: string;
    wallet: string;
    findInfluencers: string;
    mySubscriptions: string;
    callHistory: string;
    favorites: string;
    recharge: string;
  };
  
  // Influencer App
  influencer: {
    dashboard: string;
    earnings: string;
    followers: string;
    goLive: string;
    myBlog: string;
    analytics: string;
    withdrawal: string;
    schedule: string;
    reviews: string;
    agency: string;
    payouts: string;
    performance: string;
    callRequests: string;
    liveNow: string;
  };
  
  // Admin Panel
  admin: {
    dashboard: string;
    users: string;
    influencers: string;
    billing: string;
    payouts: string;
    agencies: string;
    approvals: string;
    security: string;
    paymentGateways: string;
    marketplace: string;
    apiSettings: string;
    tariffPlans: string;
    coworkers: string;
    appControl: string;
    reports: string;
    systemLogs: string;
  };
  
  // Messages
  messages: {
    welcome: string;
    loginSuccess: string;
    logoutSuccess: string;
    error: string;
    success: string;
    warning: string;
    info: string;
    saveSuccess: string;
    deleteSuccess: string;
    updateSuccess: string;
    operationFailed: string;
    confirmDelete: string;
    unsavedChanges: string;
    noData: string;
    invalidInput: string;
  };
  
  // Labels
  labels: {
    email: string;
    password: string;
    username: string;
    fullName: string;
    phoneNumber: string;
    country: string;
    dateOfBirth: string;
    gender: string;
    bio: string;
    status: string;
    amount: string;
    balance: string;
    total: string;
    date: string;
    time: string;
    duration: string;
    category: string;
    description: string;
  };
};

// Language translations
const translations: Record<string, TranslationKeys> = {
  en: {
    common: {
      home: 'Home',
      profile: 'Profile',
      settings: 'Settings',
      logout: 'Logout',
      login: 'Login',
      signup: 'Sign Up',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      view: 'View',
      search: 'Search',
      filter: 'Filter',
      loading: 'Loading...',
      submit: 'Submit',
      back: 'Back',
      next: 'Next',
      confirm: 'Confirm',
      close: 'Close',
      yes: 'Yes',
      no: 'No',
      language: 'Language',
      theme: 'Theme',
      notifications: 'Notifications',
    },
    user: {
      dashboard: 'Dashboard',
      credits: 'Credits',
      sapphires: 'Sapphires',
      videoCall: 'Video Call',
      randomCall: 'Random Call',
      liveStream: 'Live Stream',
      messages: 'Messages',
      games: 'Games',
      marketplace: 'Marketplace',
      achievements: 'Achievements',
      subscription: 'Subscription',
      referrals: 'Referrals',
      wallet: 'Wallet',
      findInfluencers: 'Find Influencers',
      mySubscriptions: 'My Subscriptions',
      callHistory: 'Call History',
      favorites: 'Favorites',
      recharge: 'Recharge',
    },
    influencer: {
      dashboard: 'Dashboard',
      earnings: 'Earnings',
      followers: 'Followers',
      goLive: 'Go Live',
      myBlog: 'My Blog',
      analytics: 'Analytics',
      withdrawal: 'Withdrawal',
      schedule: 'Schedule',
      reviews: 'Reviews',
      agency: 'Agency',
      payouts: 'Payouts',
      performance: 'Performance',
      callRequests: 'Call Requests',
      liveNow: 'Live Now',
    },
    admin: {
      dashboard: 'Dashboard',
      users: 'Users',
      influencers: 'Influencers',
      billing: 'Billing',
      payouts: 'Payouts',
      agencies: 'Agencies',
      approvals: 'Approvals',
      security: 'Security',
      paymentGateways: 'Payment Gateways',
      marketplace: 'Marketplace',
      apiSettings: 'API Settings',
      tariffPlans: 'Tariff Plans',
      coworkers: 'Coworkers',
      appControl: 'App Control',
      reports: 'Reports',
      systemLogs: 'System Logs',
    },
    messages: {
      welcome: 'Welcome to Sapphire Live!',
      loginSuccess: 'Login successful!',
      logoutSuccess: 'Logged out successfully!',
      error: 'An error occurred',
      success: 'Operation successful!',
      warning: 'Warning',
      info: 'Information',
      saveSuccess: 'Saved successfully!',
      deleteSuccess: 'Deleted successfully!',
      updateSuccess: 'Updated successfully!',
      operationFailed: 'Operation failed',
      confirmDelete: 'Are you sure you want to delete this?',
      unsavedChanges: 'You have unsaved changes',
      noData: 'No data available',
      invalidInput: 'Invalid input',
    },
    labels: {
      email: 'Email',
      password: 'Password',
      username: 'Username',
      fullName: 'Full Name',
      phoneNumber: 'Phone Number',
      country: 'Country',
      dateOfBirth: 'Date of Birth',
      gender: 'Gender',
      bio: 'Bio',
      status: 'Status',
      amount: 'Amount',
      balance: 'Balance',
      total: 'Total',
      date: 'Date',
      time: 'Time',
      duration: 'Duration',
      category: 'Category',
      description: 'Description',
    },
  },
  es: {
    common: {
      home: 'Inicio',
      profile: 'Perfil',
      settings: 'Configuración',
      logout: 'Cerrar sesión',
      login: 'Iniciar sesión',
      signup: 'Registrarse',
      save: 'Guardar',
      cancel: 'Cancelar',
      delete: 'Eliminar',
      edit: 'Editar',
      view: 'Ver',
      search: 'Buscar',
      filter: 'Filtrar',
      loading: 'Cargando...',
      submit: 'Enviar',
      back: 'Atrás',
      next: 'Siguiente',
      confirm: 'Confirmar',
      close: 'Cerrar',
      yes: 'Sí',
      no: 'No',
      language: 'Idioma',
      theme: 'Tema',
      notifications: 'Notificaciones',
    },
    user: {
      dashboard: 'Panel',
      credits: 'Créditos',
      sapphires: 'Zafiros',
      videoCall: 'Videollamada',
      randomCall: 'Llamada Aleatoria',
      liveStream: 'Transmisión en Vivo',
      messages: 'Mensajes',
      games: 'Juegos',
      marketplace: 'Mercado',
      achievements: 'Logros',
      subscription: 'Suscripción',
      referrals: 'Referencias',
      wallet: 'Cartera',
      findInfluencers: 'Encontrar Influencers',
      mySubscriptions: 'Mis Suscripciones',
      callHistory: 'Historial de Llamadas',
      favorites: 'Favoritos',
      recharge: 'Recargar',
    },
    influencer: {
      dashboard: 'Panel',
      earnings: 'Ganancias',
      followers: 'Seguidores',
      goLive: 'En Vivo',
      myBlog: 'Mi Blog',
      analytics: 'Análisis',
      withdrawal: 'Retiro',
      schedule: 'Horario',
      reviews: 'Reseñas',
      agency: 'Agencia',
      payouts: 'Pagos',
      performance: 'Rendimiento',
      callRequests: 'Solicitudes de Llamadas',
      liveNow: 'En Vivo Ahora',
    },
    admin: {
      dashboard: 'Panel',
      users: 'Usuarios',
      influencers: 'Influencers',
      billing: 'Facturación',
      payouts: 'Pagos',
      agencies: 'Agencias',
      approvals: 'Aprobaciones',
      security: 'Seguridad',
      paymentGateways: 'Pasarelas de Pago',
      marketplace: 'Mercado',
      apiSettings: 'Configuración API',
      tariffPlans: 'Planes de Tarifas',
      coworkers: 'Compañeros',
      appControl: 'Control de App',
      reports: 'Informes',
      systemLogs: 'Registros del Sistema',
    },
    messages: {
      welcome: '¡Bienvenido a Sapphire Live!',
      loginSuccess: '¡Inicio de sesión exitoso!',
      logoutSuccess: '¡Sesión cerrada exitosamente!',
      error: 'Ocurrió un error',
      success: '¡Operación exitosa!',
      warning: 'Advertencia',
      info: 'Información',
      saveSuccess: '¡Guardado exitosamente!',
      deleteSuccess: '¡Eliminado exitosamente!',
      updateSuccess: '¡Actualizado exitosamente!',
      operationFailed: 'La operación falló',
      confirmDelete: '¿Estás seguro de que quieres eliminar esto?',
      unsavedChanges: 'Tienes cambios sin guardar',
      noData: 'No hay datos disponibles',
      invalidInput: 'Entrada inválida',
    },
    labels: {
      email: 'Correo electrónico',
      password: 'Contraseña',
      username: 'Nombre de usuario',
      fullName: 'Nombre completo',
      phoneNumber: 'Número de teléfono',
      country: 'País',
      dateOfBirth: 'Fecha de nacimiento',
      gender: 'Género',
      bio: 'Biografía',
      status: 'Estado',
      amount: 'Cantidad',
      balance: 'Saldo',
      total: 'Total',
      date: 'Fecha',
      time: 'Hora',
      duration: 'Duración',
      category: 'Categoría',
      description: 'Descripción',
    },
  },
  fr: {
    common: {
      home: 'Accueil',
      profile: 'Profil',
      settings: 'Paramètres',
      logout: 'Déconnexion',
      login: 'Connexion',
      signup: "S'inscrire",
      save: 'Enregistrer',
      cancel: 'Annuler',
      delete: 'Supprimer',
      edit: 'Modifier',
      view: 'Voir',
      search: 'Rechercher',
      filter: 'Filtrer',
      loading: 'Chargement...',
      submit: 'Soumettre',
      back: 'Retour',
      next: 'Suivant',
      confirm: 'Confirmer',
      close: 'Fermer',
      yes: 'Oui',
      no: 'Non',
      language: 'Langue',
      theme: 'Thème',
      notifications: 'Notifications',
    },
    user: {
      dashboard: 'Tableau de bord',
      credits: 'Crédits',
      sapphires: 'Saphirs',
      videoCall: 'Appel vidéo',
      randomCall: 'Appel aléatoire',
      liveStream: 'Direct',
      messages: 'Messages',
      games: 'Jeux',
      marketplace: 'Marché',
      achievements: 'Réalisations',
      subscription: 'Abonnement',
      referrals: 'Parrainages',
      wallet: 'Portefeuille',
      findInfluencers: 'Trouver des Influenceurs',
      mySubscriptions: 'Mes Abonnements',
      callHistory: "Historique d'appels",
      favorites: 'Favoris',
      recharge: 'Recharger',
    },
    influencer: {
      dashboard: 'Tableau de bord',
      earnings: 'Gains',
      followers: 'Abonnés',
      goLive: 'En direct',
      myBlog: 'Mon Blog',
      analytics: 'Analytique',
      withdrawal: 'Retrait',
      schedule: 'Horaire',
      reviews: 'Avis',
      agency: 'Agence',
      payouts: 'Paiements',
      performance: 'Performance',
      callRequests: "Demandes d'appel",
      liveNow: 'En direct maintenant',
    },
    admin: {
      dashboard: 'Tableau de bord',
      users: 'Utilisateurs',
      influencers: 'Influenceurs',
      billing: 'Facturation',
      payouts: 'Paiements',
      agencies: 'Agences',
      approvals: 'Approbations',
      security: 'Sécurité',
      paymentGateways: 'Passerelles de paiement',
      marketplace: 'Marché',
      apiSettings: 'Paramètres API',
      tariffPlans: 'Plans tarifaires',
      coworkers: 'Collègues',
      appControl: "Contrôle de l'application",
      reports: 'Rapports',
      systemLogs: 'Journaux système',
    },
    messages: {
      welcome: 'Bienvenue sur Sapphire Live!',
      loginSuccess: 'Connexion réussie!',
      logoutSuccess: 'Déconnexion réussie!',
      error: "Une erreur s'est produite",
      success: 'Opération réussie!',
      warning: 'Avertissement',
      info: 'Information',
      saveSuccess: 'Enregistré avec succès!',
      deleteSuccess: 'Supprimé avec succès!',
      updateSuccess: 'Mis à jour avec succès!',
      operationFailed: "L'opération a échoué",
      confirmDelete: 'Êtes-vous sûr de vouloir supprimer ceci?',
      unsavedChanges: 'Vous avez des modifications non enregistrées',
      noData: 'Aucune donnée disponible',
      invalidInput: 'Entrée invalide',
    },
    labels: {
      email: 'Email',
      password: 'Mot de passe',
      username: "Nom d'utilisateur",
      fullName: 'Nom complet',
      phoneNumber: 'Numéro de téléphone',
      country: 'Pays',
      dateOfBirth: 'Date de naissance',
      gender: 'Genre',
      bio: 'Biographie',
      status: 'Statut',
      amount: 'Montant',
      balance: 'Solde',
      total: 'Total',
      date: 'Date',
      time: 'Heure',
      duration: 'Durée',
      category: 'Catégorie',
      description: 'Description',
    },
  },
  de: {
    common: {
      home: 'Startseite',
      profile: 'Profil',
      settings: 'Einstellungen',
      logout: 'Abmelden',
      login: 'Anmelden',
      signup: 'Registrieren',
      save: 'Speichern',
      cancel: 'Abbrechen',
      delete: 'Löschen',
      edit: 'Bearbeiten',
      view: 'Ansehen',
      search: 'Suchen',
      filter: 'Filtern',
      loading: 'Laden...',
      submit: 'Absenden',
      back: 'Zurück',
      next: 'Weiter',
      confirm: 'Bestätigen',
      close: 'Schließen',
      yes: 'Ja',
      no: 'Nein',
      language: 'Sprache',
      theme: 'Design',
      notifications: 'Benachrichtigungen',
    },
    user: {
      dashboard: 'Dashboard',
      credits: 'Credits',
      sapphires: 'Saphire',
      videoCall: 'Videoanruf',
      randomCall: 'Zufälliger Anruf',
      liveStream: 'Live-Stream',
      messages: 'Nachrichten',
      games: 'Spiele',
      marketplace: 'Marktplatz',
      achievements: 'Erfolge',
      subscription: 'Abonnement',
      referrals: 'Empfehlungen',
      wallet: 'Brieftasche',
      findInfluencers: 'Influencer finden',
      mySubscriptions: 'Meine Abonnements',
      callHistory: 'Anrufverlauf',
      favorites: 'Favoriten',
      recharge: 'Aufladen',
    },
    influencer: {
      dashboard: 'Dashboard',
      earnings: 'Einnahmen',
      followers: 'Follower',
      goLive: 'Live gehen',
      myBlog: 'Mein Blog',
      analytics: 'Analytik',
      withdrawal: 'Auszahlung',
      schedule: 'Zeitplan',
      reviews: 'Bewertungen',
      agency: 'Agentur',
      payouts: 'Auszahlungen',
      performance: 'Leistung',
      callRequests: 'Anrufanfragen',
      liveNow: 'Jetzt live',
    },
    admin: {
      dashboard: 'Dashboard',
      users: 'Benutzer',
      influencers: 'Influencer',
      billing: 'Abrechnung',
      payouts: 'Auszahlungen',
      agencies: 'Agenturen',
      approvals: 'Genehmigungen',
      security: 'Sicherheit',
      paymentGateways: 'Zahlungsgateways',
      marketplace: 'Marktplatz',
      apiSettings: 'API-Einstellungen',
      tariffPlans: 'Tarifpläne',
      coworkers: 'Mitarbeiter',
      appControl: 'App-Steuerung',
      reports: 'Berichte',
      systemLogs: 'Systemprotokolle',
    },
    messages: {
      welcome: 'Willkommen bei Sapphire Live!',
      loginSuccess: 'Anmeldung erfolgreich!',
      logoutSuccess: 'Erfolgreich abgemeldet!',
      error: 'Ein Fehler ist aufgetreten',
      success: 'Operation erfolgreich!',
      warning: 'Warnung',
      info: 'Information',
      saveSuccess: 'Erfolgreich gespeichert!',
      deleteSuccess: 'Erfolgreich gelöscht!',
      updateSuccess: 'Erfolgreich aktualisiert!',
      operationFailed: 'Operation fehlgeschlagen',
      confirmDelete: 'Möchten Sie dies wirklich löschen?',
      unsavedChanges: 'Sie haben ungespeicherte Änderungen',
      noData: 'Keine Daten verfügbar',
      invalidInput: 'Ungültige Eingabe',
    },
    labels: {
      email: 'E-Mail',
      password: 'Passwort',
      username: 'Benutzername',
      fullName: 'Vollständiger Name',
      phoneNumber: 'Telefonnummer',
      country: 'Land',
      dateOfBirth: 'Geburtsdatum',
      gender: 'Geschlecht',
      bio: 'Biografie',
      status: 'Status',
      amount: 'Betrag',
      balance: 'Guthaben',
      total: 'Gesamt',
      date: 'Datum',
      time: 'Zeit',
      duration: 'Dauer',
      category: 'Kategorie',
      description: 'Beschreibung',
    },
  },
  zh: {
    common: {
      home: '首页',
      profile: '个人资料',
      settings: '设置',
      logout: '退出登录',
      login: '登录',
      signup: '注册',
      save: '保存',
      cancel: '取消',
      delete: '删除',
      edit: '编辑',
      view: '查看',
      search: '搜索',
      filter: '筛选',
      loading: '加载中...',
      submit: '提交',
      back: '返回',
      next: '下一步',
      confirm: '确认',
      close: '关闭',
      yes: '是',
      no: '否',
      language: '语言',
      theme: '主题',
      notifications: '通知',
    },
    user: {
      dashboard: '仪表板',
      credits: '积分',
      sapphires: '蓝宝石',
      videoCall: '视频通话',
      randomCall: '随机通话',
      liveStream: '直播',
      messages: '消息',
      games: '游戏',
      marketplace: '市场',
      achievements: '成就',
      subscription: '订阅',
      referrals: '推荐',
      wallet: '钱包',
      findInfluencers: '查找网红',
      mySubscriptions: '我的订阅',
      callHistory: '通话记录',
      favorites: '收藏',
      recharge: '充值',
    },
    influencer: {
      dashboard: '仪表板',
      earnings: '收入',
      followers: '粉丝',
      goLive: '开始直播',
      myBlog: '我的博客',
      analytics: '分析',
      withdrawal: '提现',
      schedule: '日程',
      reviews: '评论',
      agency: '机构',
      payouts: '付款',
      performance: '表现',
      callRequests: '通话请求',
      liveNow: '正在直播',
    },
    admin: {
      dashboard: '仪表板',
      users: '用户',
      influencers: '网红',
      billing: '账单',
      payouts: '付款',
      agencies: '机构',
      approvals: '审批',
      security: '安全',
      paymentGateways: '支付网关',
      marketplace: '市场',
      apiSettings: 'API设置',
      tariffPlans: '资费计划',
      coworkers: '同事',
      appControl: '应用控制',
      reports: '报告',
      systemLogs: '系统日志',
    },
    messages: {
      welcome: '欢迎来到Sapphire Live！',
      loginSuccess: '登录成功！',
      logoutSuccess: '退出成功！',
      error: '发生错误',
      success: '操作成功！',
      warning: '警告',
      info: '信息',
      saveSuccess: '保存成功！',
      deleteSuccess: '删除成功！',
      updateSuccess: '更新成功！',
      operationFailed: '操作失败',
      confirmDelete: '您确定要删除吗？',
      unsavedChanges: '您有未保存的更改',
      noData: '无数据',
      invalidInput: '输入无效',
    },
    labels: {
      email: '邮箱',
      password: '密码',
      username: '用户名',
      fullName: '全名',
      phoneNumber: '电话号码',
      country: '国家',
      dateOfBirth: '出生日期',
      gender: '性别',
      bio: '简介',
      status: '状态',
      amount: '金额',
      balance: '余额',
      total: '总计',
      date: '日期',
      time: '时间',
      duration: '时长',
      category: '类别',
      description: '描述',
    },
  },
  ar: {
    common: {
      home: 'الرئيسية',
      profile: 'الملف الشخصي',
      settings: 'الإعدادات',
      logout: 'تسجيل الخروج',
      login: 'تسجيل الدخول',
      signup: 'إنشاء حساب',
      save: 'حفظ',
      cancel: 'إلغاء',
      delete: 'حذف',
      edit: 'تعديل',
      view: 'عرض',
      search: 'بحث',
      filter: 'تصفية',
      loading: 'جاري التحميل...',
      submit: 'إرسال',
      back: 'رجوع',
      next: 'التالي',
      confirm: 'تأكيد',
      close: 'إغلاق',
      yes: 'نعم',
      no: 'لا',
      language: 'اللغة',
      theme: 'المظهر',
      notifications: 'الإشعارات',
    },
    user: {
      dashboard: 'لوحة التحكم',
      credits: 'الأرصدة',
      sapphires: 'الياقوت',
      videoCall: 'مكالمة فيديو',
      randomCall: 'مكالمة عشوائية',
      liveStream: 'بث مباشر',
      messages: 'الرسائل',
      games: 'الألعاب',
      marketplace: 'السوق',
      achievements: 'الإنجازات',
      subscription: 'الاشتراك',
      referrals: 'الإحالات',
      wallet: 'المحفظة',
      findInfluencers: 'البحث عن المؤثرين',
      mySubscriptions: 'اشتراكاتي',
      callHistory: 'سجل المكالمات',
      favorites: 'المفضلة',
      recharge: 'إعادة الشحن',
    },
    influencer: {
      dashboard: 'لوحة التحكم',
      earnings: 'الأرباح',
      followers: 'المتابعون',
      goLive: 'بث مباشر',
      myBlog: 'مدونتي',
      analytics: 'التحليلات',
      withdrawal: 'السحب',
      schedule: 'الجدول',
      reviews: 'التقييمات',
      agency: 'الوكالة',
      payouts: 'المدفوعات',
      performance: 'الأداء',
      callRequests: 'طلبات المكالمات',
      liveNow: 'مباشر الآن',
    },
    admin: {
      dashboard: 'لوحة التحكم',
      users: 'المستخدمون',
      influencers: 'المؤثرون',
      billing: 'الفواتير',
      payouts: 'المدفوعات',
      agencies: 'الوكالات',
      approvals: 'الموافقات',
      security: 'الأمان',
      paymentGateways: 'بوابات الدفع',
      marketplace: 'السوق',
      apiSettings: 'إعدادات API',
      tariffPlans: 'خطط التعرفة',
      coworkers: 'زملاء العمل',
      appControl: 'التحكم في التطبيق',
      reports: 'التقارير',
      systemLogs: 'سجلات النظام',
    },
    messages: {
      welcome: 'مرحبا بك في Sapphire Live!',
      loginSuccess: 'تم تسجيل الدخول بنجاح!',
      logoutSuccess: 'تم تسجيل الخروج بنجاح!',
      error: 'حدث خطأ',
      success: 'نجحت العملية!',
      warning: 'تحذير',
      info: 'معلومات',
      saveSuccess: 'تم الحفظ بنجاح!',
      deleteSuccess: 'تم الحذف بنجاح!',
      updateSuccess: 'تم التحديث بنجاح!',
      operationFailed: 'فشلت العملية',
      confirmDelete: 'هل أنت متأكد أنك تريد الحذف؟',
      unsavedChanges: 'لديك تغييرات غير محفوظة',
      noData: 'لا توجد بيانات',
      invalidInput: 'إدخال غير صالح',
    },
    labels: {
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      username: 'اسم المستخدم',
      fullName: 'الاسم الكامل',
      phoneNumber: 'رقم الهاتف',
      country: 'البلد',
      dateOfBirth: 'تاريخ الميلاد',
      gender: 'الجنس',
      bio: 'السيرة الذاتية',
      status: 'الحالة',
      amount: 'المبلغ',
      balance: 'الرصيد',
      total: 'المجموع',
      date: 'التاريخ',
      time: 'الوقت',
      duration: 'المدة',
      category: 'الفئة',
      description: 'الوصف',
    },
  },
  hi: {
    common: {
      home: 'होम',
      profile: 'प्रोफाइल',
      settings: 'सेटिंग्स',
      logout: 'लॉगआउट',
      login: 'लॉगिन',
      signup: 'साइन अप',
      save: 'सहेजें',
      cancel: 'रद्द करें',
      delete: 'हटाएं',
      edit: 'संपादित करें',
      view: 'देखें',
      search: 'खोजें',
      filter: 'फ़िल्टर',
      loading: 'लोड हो रहा है...',
      submit: 'सबमिट करें',
      back: 'वापस',
      next: 'अगला',
      confirm: 'पुष्टि करें',
      close: 'बंद करें',
      yes: 'हां',
      no: 'नहीं',
      language: 'भाषा',
      theme: 'थीम',
      notifications: 'सूचनाएं',
    },
    user: {
      dashboard: 'डैशबोर्ड',
      credits: 'क्रेडिट',
      sapphires: 'नीलम',
      videoCall: 'वीडियो कॉल',
      randomCall: 'रैंडम कॉल',
      liveStream: 'लाइव स्ट्रीम',
      messages: 'संदेश',
      games: 'गेम',
      marketplace: 'मार्केटप्लेस',
      achievements: 'उपलब्धियां',
      subscription: 'सदस्यता',
      referrals: 'रेफरल',
      wallet: 'वॉलेट',
      findInfluencers: 'इन्फ्लुएंसर खोजें',
      mySubscriptions: 'मेरी सदस्यताएं',
      callHistory: 'कॉल हिस्ट्री',
      favorites: 'पसंदीदा',
      recharge: 'रिचार्ज',
    },
    influencer: {
      dashboard: 'डैशबोर्ड',
      earnings: 'कमाई',
      followers: 'फॉलोअर्स',
      goLive: 'लाइव जाएं',
      myBlog: 'मेरा ब्लॉग',
      analytics: 'एनालिटिक्स',
      withdrawal: 'निकासी',
      schedule: 'शेड्यूल',
      reviews: 'समीक्षाएं',
      agency: 'एजेंसी',
      payouts: 'भुगतान',
      performance: 'प्रदर्शन',
      callRequests: 'कॉल अनुरोध',
      liveNow: 'अभी लाइव',
    },
    admin: {
      dashboard: 'डैशबोर्ड',
      users: 'उपयोगकर्ता',
      influencers: 'इन्फ्लुएंसर',
      billing: 'बिलिंग',
      payouts: 'भुगतान',
      agencies: 'एजेंसियां',
      approvals: 'स्वीकृति',
      security: 'सुरक्षा',
      paymentGateways: 'पेमेंट गेटवे',
      marketplace: 'मार्केटप्लेस',
      apiSettings: 'API सेटिंग्स',
      tariffPlans: 'टैरिफ प्लान',
      coworkers: 'सहकर्मी',
      appControl: 'ऐप कंट्रोल',
      reports: 'रिपोर्ट',
      systemLogs: 'सिस्टम लॉग',
    },
    messages: {
      welcome: 'Sapphire Live में आपका स्वागत है!',
      loginSuccess: 'लॉगिन सफल!',
      logoutSuccess: 'लॉगआउट सफल!',
      error: 'एक त्रुटि हुई',
      success: 'ऑपरेशन सफल!',
      warning: 'चेतावनी',
      info: 'जानकारी',
      saveSuccess: 'सफलतापूर्वक सहेजा गया!',
      deleteSuccess: 'सफलतापूर्वक हटाया गया!',
      updateSuccess: 'सफलतापूर्वक अपडेट किया गया!',
      operationFailed: 'ऑपरेशन विफल',
      confirmDelete: 'क्या आप वाकई इसे हटाना चाहते हैं?',
      unsavedChanges: 'आपके पास अनसेव्ड परिवर्तन हैं',
      noData: 'कोई डेटा उपलब्ध नहीं',
      invalidInput: 'अमान्य इनपुट',
    },
    labels: {
      email: 'ईमेल',
      password: 'पासवर्ड',
      username: 'यूजरनेम',
      fullName: 'पूरा नाम',
      phoneNumber: 'फोन नंबर',
      country: 'देश',
      dateOfBirth: 'जन्म तिथि',
      gender: 'लिंग',
      bio: 'बायो',
      status: 'स्थिति',
      amount: 'राशि',
      balance: 'बैलेंस',
      total: 'कुल',
      date: 'तारीख',
      time: 'समय',
      duration: 'अवधि',
      category: 'श्रेणी',
      description: 'विवरण',
    },
  },
  pt: {
    common: {
      home: 'Início',
      profile: 'Perfil',
      settings: 'Configurações',
      logout: 'Sair',
      login: 'Entrar',
      signup: 'Cadastrar',
      save: 'Salvar',
      cancel: 'Cancelar',
      delete: 'Excluir',
      edit: 'Editar',
      view: 'Ver',
      search: 'Pesquisar',
      filter: 'Filtrar',
      loading: 'Carregando...',
      submit: 'Enviar',
      back: 'Voltar',
      next: 'Próximo',
      confirm: 'Confirmar',
      close: 'Fechar',
      yes: 'Sim',
      no: 'Não',
      language: 'Idioma',
      theme: 'Tema',
      notifications: 'Notificações',
    },
    user: {
      dashboard: 'Painel',
      credits: 'Créditos',
      sapphires: 'Safiras',
      videoCall: 'Chamada de Vídeo',
      randomCall: 'Chamada Aleatória',
      liveStream: 'Transmissão ao Vivo',
      messages: 'Mensagens',
      games: 'Jogos',
      marketplace: 'Mercado',
      achievements: 'Conquistas',
      subscription: 'Assinatura',
      referrals: 'Indicações',
      wallet: 'Carteira',
      findInfluencers: 'Encontrar Influenciadores',
      mySubscriptions: 'Minhas Assinaturas',
      callHistory: 'Histórico de Chamadas',
      favorites: 'Favoritos',
      recharge: 'Recarregar',
    },
    influencer: {
      dashboard: 'Painel',
      earnings: 'Ganhos',
      followers: 'Seguidores',
      goLive: 'Ao Vivo',
      myBlog: 'Meu Blog',
      analytics: 'Análises',
      withdrawal: 'Saque',
      schedule: 'Agenda',
      reviews: 'Avaliações',
      agency: 'Agência',
      payouts: 'Pagamentos',
      performance: 'Desempenho',
      callRequests: 'Solicitações de Chamadas',
      liveNow: 'Ao Vivo Agora',
    },
    admin: {
      dashboard: 'Painel',
      users: 'Usuários',
      influencers: 'Influenciadores',
      billing: 'Faturamento',
      payouts: 'Pagamentos',
      agencies: 'Agências',
      approvals: 'Aprovações',
      security: 'Segurança',
      paymentGateways: 'Gateways de Pagamento',
      marketplace: 'Mercado',
      apiSettings: 'Configurações de API',
      tariffPlans: 'Planos Tarifários',
      coworkers: 'Colegas',
      appControl: 'Controle do App',
      reports: 'Relatórios',
      systemLogs: 'Logs do Sistema',
    },
    messages: {
      welcome: 'Bem-vindo ao Sapphire Live!',
      loginSuccess: 'Login bem-sucedido!',
      logoutSuccess: 'Logout realizado com sucesso!',
      error: 'Ocorreu um erro',
      success: 'Operação bem-sucedida!',
      warning: 'Aviso',
      info: 'Informação',
      saveSuccess: 'Salvo com sucesso!',
      deleteSuccess: 'Excluído com sucesso!',
      updateSuccess: 'Atualizado com sucesso!',
      operationFailed: 'Operação falhou',
      confirmDelete: 'Tem certeza de que deseja excluir isso?',
      unsavedChanges: 'Você tem alterações não salvas',
      noData: 'Nenhum dado disponível',
      invalidInput: 'Entrada inválida',
    },
    labels: {
      email: 'E-mail',
      password: 'Senha',
      username: 'Nome de usuário',
      fullName: 'Nome completo',
      phoneNumber: 'Número de telefone',
      country: 'País',
      dateOfBirth: 'Data de nascimento',
      gender: 'Gênero',
      bio: 'Biografia',
      status: 'Status',
      amount: 'Quantia',
      balance: 'Saldo',
      total: 'Total',
      date: 'Data',
      time: 'Hora',
      duration: 'Duração',
      category: 'Categoria',
      description: 'Descrição',
    },
  },
};

// Language options
export const AVAILABLE_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
];

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: TranslationKeys;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<string>(() => {
    // Get from localStorage or default to English
    if (typeof window !== 'undefined') {
      return localStorage.getItem('sapphire-language') || 'en';
    }
    return 'en';
  });

  const setLanguage = (lang: string) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('sapphire-language', lang);
      // Update HTML dir attribute for RTL languages
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = lang;
    }
  };

  useEffect(() => {
    // Set initial direction
    if (typeof window !== 'undefined') {
      document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = language;
    }
  }, [language]);

  const t = translations[language] || translations.en;
  const isRTL = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

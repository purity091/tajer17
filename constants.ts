
import { SlideContent } from './types';

// Al-Tajer Digital Brand Colors
export const COLORS = {
  // Primary Brand Colors
  white: '#FFFFFF',
  lightGray: '#F8FAFC',
  electricBlue: '#2563EB',
  charcoalBlack: '#0F172A',
  darkGray: '#4B5563',
  
  // Accent Colors for Tags & Highlights
  mintGreen: '#10B981',
  softPurple: '#A855F7',
  orange: '#F97316',
  
  // Supporting Colors
  slate100: '#F1F5F9',
  slate200: '#E2E8F0',
  slate300: '#CBD5E1',
  slate500: '#64748B',
  slate700: '#334155',
  slate900: '#0F172A',
};

export const THEMES = [
  { 
    name: 'التاجر الرقمي', 
    primary: COLORS.electricBlue, 
    secondary: COLORS.charcoalBlack, 
    bg: COLORS.white, 
    text: COLORS.charcoalBlack 
  },
  { 
    name: 'الأبيض النقي', 
    primary: COLORS.charcoalBlack, 
    secondary: COLORS.electricBlue, 
    bg: COLORS.lightGray, 
    text: COLORS.charcoalBlack 
  },
  { 
    name: 'النعناع المنعش', 
    primary: COLORS.mintGreen, 
    secondary: COLORS.electricBlue, 
    bg: '#F0FDF4', 
    text: COLORS.charcoalBlack 
  },
  { 
    name: 'البنفسجي الهادئ', 
    primary: COLORS.softPurple, 
    secondary: COLORS.electricBlue, 
    bg: '#FAF5FF', 
    text: COLORS.charcoalBlack 
  },
  { 
    name: 'البرتقالي الحيوي', 
    primary: COLORS.orange, 
    secondary: COLORS.electricBlue, 
    bg: '#FFF7ED', 
    text: COLORS.charcoalBlack 
  },
  { 
    name: 'الرمادي الاحترافي', 
    primary: COLORS.slate700, 
    secondary: COLORS.electricBlue, 
    bg: COLORS.lightGray, 
    text: COLORS.charcoalBlack 
  },
  { 
    name: 'الأزرق العميق', 
    primary: '#1E40AF', 
    secondary: '#3B82F6', 
    bg: '#EFF6FF', 
    text: COLORS.charcoalBlack 
  },
  { 
    name: 'الوضع الداكن', 
    primary: COLORS.electricBlue, 
    secondary: COLORS.mintGreen, 
    bg: COLORS.charcoalBlack, 
    text: COLORS.white 
  },
];

export const LOGO_OPTIONS = [
  { id: 1, src: '/logooo/logo-1.png', alt: 'شعار 1' },
  { id: 2, src: '/logooo/logo-2.png', alt: 'شعار 2' },
  { id: 3, src: '/logooo/logo-3.png', alt: 'شعار 3' },
  { id: 4, src: '/logooo/logo-4.png', alt: 'شعار 4' },
];

export const DEFAULT_SLIDE: SlideContent = {
  id: '1',
  topTitle: 'منصة التاجر الرقمية',
  headerTitle: 'انطلق بمشروعك التجاري نحو النجاح',
  headerSubtitle: 'الحل المتكامل لإدارة وتنمية أعمالك التجارية في المملكة',
  section1Title: 'خدماتنا الرئيسية',
  section1Items: ['إدارة المتاجر الإلكترونية', 'الحلول التسويقية'],
  section2Title: 'مميزات المنصة',
  section2Items: [
    'لوحة تحكم شاملة وسهلة الاستخدام',
    'تحليلات متقدمة لأداء المبيعات',
    'تكامل مع بوابات الدفع المحلية',
    'دعم فني على مدار الساعة'
  ],
  qrCodeText: 'ابدأ الآن',
  deadlineTitle: 'عرض خاص',
  deadlineDate: 'خصم 30% للشهر الأول',
  footerPhone: '9200XXXXX',
  footerWebsite: 'al-investor.com',
  footerBrand: 'منصة التاجر الرقمية',
  primaryColor: THEMES[0].primary,
  secondaryColor: THEMES[0].secondary,
  backgroundColor: THEMES[0].bg,
  textColor: THEMES[0].text,
  logoOption: null,
};

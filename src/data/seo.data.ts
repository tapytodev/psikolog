export type Locale = 'tr_TR' | 'en_US';

export interface SeoOrganization {
  name: string;
  logo: string;
  description?: string;
  sameAs?: string[];
  contact?: { email?: string; telephone?: string; address?: string };
}

export interface SeoData {
  siteName: string;
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  siteUrl: string;
  locale: Locale;
  author: string;
  themeColor: string;
  twitter?: { handle?: string; card?: 'summary' | 'summary_large_image' };
  organization?: SeoOrganization;
  routes?: string[];
}

export const seoData: SeoData = {
  siteName: 'Dr. Elif Arslan',
  title: 'Dr. Elif Arslan — Klinik Psikolog · Bireysel Psikoterapi',
  titleTemplate: '%s · Dr. Elif Arslan',
  description:
    'Klinik psikolog Dr. Elif Arslan. Yetişkinlerle psikodinamik yönelimli bireysel psikoterapi. Online ve Nişantaşı ofisinde seanslar.',
  keywords: [
    'klinik psikolog',
    'psikoterapi',
    'bireysel terapi',
    'online terapi',
    'kaygı terapisi',
    'psikodinamik terapi',
    'Nişantaşı psikolog',
  ],
  siteUrl: 'https://dr-elif-arslan.tapy.dev',
  locale: 'tr_TR',
  author: 'Dr. Elif Arslan',
  themeColor: '#4a6b5c',
  twitter: { card: 'summary_large_image' },
  organization: {
    name: 'Dr. Elif Arslan — Klinik Psikolog',
    logo: '/icon',
    description: 'Bireysel psikoterapi, psikodinamik yönelim.',
    sameAs: [],
  },
  routes: ['/'],
};

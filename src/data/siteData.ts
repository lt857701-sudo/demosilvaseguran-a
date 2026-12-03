import siteContent from './site-content.json';

export const WHATSAPP_NUMBER = siteContent.company.whatsappNumber;
export const WHATSAPP_DISPLAY = siteContent.company.whatsappDisplay;
export const INSTAGRAM_HANDLE = siteContent.company.instagramHandle;
export const INSTAGRAM_URL = siteContent.company.instagramUrl;
export const GOOGLE_MAPS_URL = siteContent.company.googleMapsUrl;
export const GOOGLE_RATING = siteContent.company.googleRating;
export const GOOGLE_REVIEWS_COUNT = siteContent.company.googleReviewsCount;

export const SITE_IMAGES = siteContent.images;
export const NAV_LINKS = siteContent.navigation;
export const TRUST_INDICATORS = siteContent.trustIndicators;
export const REMOTE_FEATURES = siteContent.remoteFeatures;
export const DIFFERENTIALS = siteContent.differentials;

export type ServiceContactOption = 'Instalação' | 'Configuração' | 'Manutenção' | 'Outro';

export interface ServiceItem {
  id: string;
  contactOption: ServiceContactOption;
  icon: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = siteContent.services as ServiceItem[];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Dispara o redirecionamento para o WhatsApp via elemento <a> nativo
 * com target="_blank" e rel="noopener noreferrer" durante interação do usuário.
 */
export function triggerWhatsAppNavigation(message: string): string {
  const url = buildWhatsAppUrl(message);
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return url;
}

export function formatBrazilPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function isValidBrazilPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length === 10 || digits.length === 11;
}

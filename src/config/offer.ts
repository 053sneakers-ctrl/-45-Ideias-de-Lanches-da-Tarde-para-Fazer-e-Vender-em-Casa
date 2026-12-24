/**
 * Configuração central da oferta.
 * Defina aqui o endereço real do seu checkout externo antes de publicar.
 * Exemplo: export const CHECKOUT_URL = 'https://pay.seucheckout.com/lanches';
 */
export const CHECKOUT_URL = 'https://pay.cakto.com.br/3947hbs_1538599?sck=pagina-de-vendas';

/**
 * Links legais configuráveis do rodapé.
 * Deixe vazio ('') caso ainda não tenha as páginas publicadas.
 */
export const PRIVACY_POLICY_URL = '';
export const TERMS_OF_USE_URL = '';

export const PRODUCT_NAME = '+45 Ideias de Lanches da Tarde para Fazer e Vender em Casa';
export const PRODUCT_PRICE_DISPLAY = 'R$ 9,90';
export const PRODUCT_PRICE_VALUE = 9.9;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function isValidExternalUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function trackInitiateCheckout(): void {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'InitiateCheckout', {
      content_name: PRODUCT_NAME,
      currency: 'BRL',
      value: PRODUCT_PRICE_VALUE,
    });
  }
}

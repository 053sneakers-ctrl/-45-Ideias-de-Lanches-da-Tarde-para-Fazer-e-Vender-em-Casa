import { ArrowRight } from 'lucide-react';
import {
  CHECKOUT_URL,
  isValidExternalUrl,
  trackInitiateCheckout,
} from '../config/offer';

interface CheckoutButtonProps {
  label: string;
  onUnconfiguredClick?: () => void;
  href?: string;
  variant?: 'primary' | 'light-surface';
  fullWidth?: boolean;
}

export function CheckoutButton({
  label,
  onUnconfiguredClick,
  href,
  variant = 'primary',
  fullWidth = false,
}: CheckoutButtonProps) {
  const hasCheckoutUrl = isValidExternalUrl(CHECKOUT_URL);

  const colorClasses =
    variant === 'primary'
      ? 'bg-[#D95B16] hover:bg-[#BF4B0E] text-white shadow-[0_6px_20px_rgba(217,91,22,0.28)]'
      : 'bg-[#D95B16] hover:bg-[#BF4B0E] text-white shadow-[0_6px_18px_rgba(35,24,18,0.16)]';

  const baseClasses = [
    'inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-4 min-h-[54px]',
    'text-[15px] sm:text-base font-extrabold tracking-tight leading-snug text-center',
    'transition-[background-color,transform] duration-150 ease-out active:scale-[0.985]',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]',
    'cursor-pointer',
    fullWidth ? 'w-full' : 'w-full sm:w-auto',
    colorClasses,
  ].join(' ');

  if (href) {
    if (isValidExternalUrl(href)) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={trackInitiateCheckout}
          className={baseClasses}
        >
          <span>{label}</span>
          <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
        </a>
      );
    }

    return (
      <a href={href} className={baseClasses}>
        <span>{label}</span>
        <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
      </a>
    );
  }

  if (hasCheckoutUrl) {
    return (
      <a
        href={CHECKOUT_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={trackInitiateCheckout}
        className={baseClasses}
      >
        <span>{label}</span>
        <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        trackInitiateCheckout();
        onUnconfiguredClick?.();
      }}
      className={baseClasses}
    >
      <span>{label}</span>
      <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
    </button>
  );
}

import { useState } from 'react';
import { Utensils } from 'lucide-react';
import { PRODUCT_NAME } from '../config/offer';

const MOCKUP_SRC = '/assets/optimized/mockup-ebook-v1-760.webp';
const MOCKUP_SRC_SET = [
  '/assets/optimized/mockup-ebook-v1-480.webp 480w',
  '/assets/optimized/mockup-ebook-v1-760.webp 760w',
  '/assets/optimized/mockup-ebook-v1-960.webp 960w',
].join(', ');
const MOCKUP_SIZES = '(max-width: 639px) 380px, (max-width: 1023px) 440px, 480px';

export function EbookMockup() {
  const [imageError, setImageError] = useState(false);

  return (
    <figure className="mx-auto w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[480px] select-none">
      {!imageError ? (
        <img
          src={MOCKUP_SRC}
          srcSet={MOCKUP_SRC_SET}
          sizes={MOCKUP_SIZES}
          alt={`Mockup do material digital ${PRODUCT_NAME} exibindo livro, celular e páginas de receitas de salgados, bolos e tortas`}
          width={1297}
          height={1212}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-auto w-full object-contain drop-shadow-[0_18px_32px_rgba(35,24,18,0.16)]"
        />
      ) : (
        <div className="flex aspect-[1297/1212] w-full flex-col items-center justify-center rounded-2xl bg-[#3B2619] p-8 text-center text-[#FAF6F0]">
          <Utensils className="mb-3 h-10 w-10 text-[#F59E0B]" aria-hidden="true" />
          <p className="text-base font-bold leading-snug">{PRODUCT_NAME}</p>
        </div>
      )}
    </figure>
  );
}

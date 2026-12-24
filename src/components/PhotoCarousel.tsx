import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, UtensilsCrossed } from 'lucide-react';
import { CAROUSEL_SLIDES, type CarouselSlide } from '../data/content';

interface PhotoCarouselProps {
  slides?: CarouselSlide[];
  theme?: 'light' | 'dark';
  showCaption?: boolean;
  aspectClass?: string;
}

export function PhotoCarousel({
  slides = CAROUSEL_SLIDES,
  theme = 'light',
  showCaption = true,
  aspectClass = 'aspect-[4/3]',
}: PhotoCarouselProps) {
  const isDark = theme === 'dark';
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedIndices, setLoadedIndices] = useState<number[]>([0]);
  const [failedIndices, setFailedIndices] = useState<number[]>([]);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const total = slides.length;

  const goTo = (index: number) => {
    const normalized = (index + total) % total;
    setActiveIndex(normalized);
    setLoadedIndices((prev) => (prev.includes(normalized) ? prev : [...prev, normalized]));
  };

  const handlePrev = () => goTo(activeIndex - 1);
  const handleNext = () => goTo(activeIndex + 1);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const currentSlide = slides[activeIndex] ?? slides[0];

  return (
    <div
      className="mx-auto w-full max-w-[760px]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Fotos de exemplos de lanches"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div
        className={`relative overflow-hidden rounded-2xl touch-pan-y ${
          isDark
            ? 'bg-[#36241A] border border-[#FAF6F0]/15'
            : 'bg-[#F2EAE0] border border-[#E2D6C5]'
        }`}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
          style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
        >
          {slides.map((slide, index) => {
            const shouldRenderImage = loadedIndices.includes(index);
            const hasFailed = failedIndices.includes(index);
            const fitClass = slide.fitClass ?? 'object-cover';

            return (
              <div
                key={slide.id}
                className={`w-full shrink-0 ${aspectClass} relative ${
                  fitClass === 'object-contain' ? 'bg-[#F3ECE1]' : isDark ? 'bg-[#36241A]' : 'bg-[#EDE3D5]'
                }`}
                aria-hidden={index !== activeIndex}
              >
                {shouldRenderImage && !hasFailed ? (
                  <img
                    src={slide.imageSrc}
                    alt={slide.alt}
                    width={slide.width}
                    height={slide.height}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedIndices((prev) => (prev.includes(index) ? prev : [...prev, index]))
                    }
                    className={`h-full w-full ${fitClass} select-none ${slide.objectClass ?? 'object-center'}`}
                    draggable={false}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#5A463A]">
                    <UtensilsCrossed className="mb-2 h-8 w-8 text-[#D95B16]" aria-hidden="true" />
                    <span className="text-sm font-semibold">{slide.title}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Botões laterais de navegação com área confortável de toque */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Ver foto anterior"
          className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF6F0]/92 text-[#231812] shadow-sm border border-[#231812]/10 transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95B16] cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Ver próxima foto"
          className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF6F0]/92 text-[#231812] shadow-sm border border-[#231812]/10 transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D95B16] cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Legenda e indicadores abaixo da foto */}
      <div
        className={`mt-4 flex flex-col gap-4 px-1 ${
          showCaption
            ? 'sm:flex-row sm:items-center sm:justify-between text-left'
            : 'items-center justify-center'
        }`}
      >
        {showCaption && (
          <div className="min-w-0">
            <p
              className={`text-base font-bold leading-snug ${
                isDark ? 'text-[#FAF6F0]' : 'text-[#231812]'
              }`}
            >
              {currentSlide.title}
            </p>
            <p
              className={`mt-0.5 text-sm leading-relaxed ${
                isDark ? 'text-[#D8C6B4]' : 'text-[#5A463A]'
              }`}
            >
              {currentSlide.description}
            </p>
          </div>
        )}

        <div
          className={`flex items-center gap-3 shrink-0 ${
            showCaption ? 'justify-between sm:justify-end' : 'justify-center'
          }`}
        >
          <span
            className={`text-xs font-semibold tabular-nums ${
              isDark ? 'text-[#D8C6B4]' : 'text-[#5A463A]'
            }`}
          >
            {activeIndex + 1} / {total}
          </span>
          <div className="flex items-center gap-2" role="tablist" aria-label="Selecionar foto">
            {slides.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Mostrar foto ${index + 1}: ${slide.title}`}
                  onClick={() => goTo(index)}
                  className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isDark ? 'focus-visible:outline-[#F59E0B]' : 'focus-visible:outline-[#D95B16]'
                  } ${
                    isActive
                      ? isDark
                        ? 'w-7 bg-[#F59E0B]'
                        : 'w-7 bg-[#D95B16]'
                      : isDark
                        ? 'w-2.5 bg-[#6E5647] hover:bg-[#9C806D]'
                        : 'w-2.5 bg-[#D4C5B2] hover:bg-[#B8A58F]'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

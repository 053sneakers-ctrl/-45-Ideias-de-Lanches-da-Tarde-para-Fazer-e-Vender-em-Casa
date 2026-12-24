import { useEffect } from 'react';
import { X } from 'lucide-react';

interface InfoModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onClose: () => void;
}

export function InfoModal({ isOpen, title, message, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231812]/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#FAF6F0] p-6 shadow-xl border border-[#E2D6C5]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3
            id="info-modal-title"
            className="text-lg font-extrabold text-[#231812] leading-snug"
          >
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar aviso"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#5A463A] hover:bg-[#EDE3D5] hover:text-[#231812] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 text-[15px] leading-relaxed text-[#5A463A]">{message}</p>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#D95B16] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#BF4B0E] cursor-pointer"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}

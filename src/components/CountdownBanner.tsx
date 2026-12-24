import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

const INITIAL_SECONDS = 10 * 60;

export function CountdownBanner() {
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div
      role="status"
      aria-live="off"
      className="w-full bg-[#C81E1E] px-4 py-2.5 text-white border-b border-[#991B1B]"
    >
      <div className="mx-auto flex max-w-[1120px] items-center justify-center gap-2 text-sm sm:text-[15px] font-bold tracking-tight">
        <Clock className="h-4 w-4 shrink-0 stroke-[2.5]" aria-hidden="true" />
        <span className="whitespace-nowrap">Tempo restante:</span>
        <span
          className="inline-flex items-center rounded-md bg-[#7F1D1D] px-2 py-0.5 text-sm sm:text-[15px] font-extrabold text-white tabular-nums"
          aria-label={`${minutes} minutos e ${seconds} segundos`}
        >
          {minutes}:{seconds}
        </span>
      </div>
    </div>
  );
}

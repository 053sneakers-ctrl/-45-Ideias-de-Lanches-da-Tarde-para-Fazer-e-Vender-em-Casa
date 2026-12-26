import { useState } from 'react';
import {
  Check,
  ChefHat,
  Clock,
  Layers,
  ListChecks,
  Smartphone,
  Tag,
  Utensils,
  Wallet,
} from 'lucide-react';
import { CheckoutButton } from './components/CheckoutButton';
import { CountdownBanner } from './components/CountdownBanner';
import { EbookMockup } from './components/EbookMockup';
import { FaqAccordion } from './components/FaqAccordion';
import { InfoModal } from './components/InfoModal';
import { PhotoCarousel } from './components/PhotoCarousel';
import {
  PRIVACY_POLICY_URL,
  PRODUCT_NAME,
  PRODUCT_PRICE_DISPLAY,
  TERMS_OF_USE_URL,
  isValidExternalUrl,
} from './config/offer';
import {
  BENEFIT_ITEMS,
  IDEAL_FOR_ITEMS,
  MATERIAL_SLIDES,
  PLAN_ITEMS,
} from './data/content';

const BENEFIT_ICONS = {
  ideias: Utensils,
  diversidade: Layers,
  organizacao: ListChecks,
  renda: Wallet,
  digital: Smartphone,
  investimento: Tag,
} as const;

interface ModalState {
  isOpen: boolean;
  title: string;
  message: string;
}

export default function App() {
  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    title: '',
    message: '',
  });

  const openModal = (title: string, message: string) => {
    setModal({ isOpen: true, title, message });
  };

  const closeModal = () => {
    setModal((prev) => ({ ...prev, isOpen: false }));
  };

  const handleUnconfiguredCheckout = () => {
    openModal(
      'Link de pagamento pendente',
      'O endereço externo de checkout ainda não foi informado. Configure a variável CHECKOUT_URL no arquivo src/config/offer.ts para ativar o redirecionamento dos botões de compra.'
    );
  };

  const handleLegalClick = (label: 'Política de Privacidade' | 'Termos de Uso', url: string) => {
    if (!isValidExternalUrl(url)) {
      openModal(
        label,
        `O link para ${label} está pronto para configuração. Defina a variável correspondente em src/config/offer.ts antes de publicar a página.`
      );
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#231812]">
      <CountdownBanner />
      <main id="topo">
        {/* Seções 1, 2 e 3: ordem estrita no celular (1. Headline -> 2. Mockup -> 3. Subheadline e Bullets) */}
        <section className="px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16">
          <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-10 items-start">
            {/* 1. HEADLINE */}
            <div className="lg:col-span-12 lg:row-start-1">
              <h1 className="text-center text-[clamp(1.5rem,5.7vw,3.25rem)] lg:text-[3.4rem] xl:text-[3.75rem] font-extrabold leading-[1.2] tracking-[-0.03em] text-[#231812] [text-wrap:normal]">
                <span className="block whitespace-nowrap">
                  +45 Ideias de Lanches Para
                </span>
                <span className="block whitespace-nowrap">
                  fazer e{' '}
                  <span className="rounded-md bg-[#FDE68A] px-2 py-[1px] text-[#231812]">
                    Vender em Casa
                  </span>
                </span>
              </h1>
            </div>

            {/* 2. MOCKUP DO PRODUTO */}
            <div className="lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:self-center py-2 lg:py-0">
              <EbookMockup />
            </div>

            {/* 3. SUBHEADLINE E CTA */}
            <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-center">
              <p className="text-lg sm:text-[19px] leading-relaxed font-bold text-[#231812] max-w-[58ch]">
                Cansado(a) de ver o dinheiro{' '}
                <span className="text-[#B91C1C]">acabar antes do mês?</span> Ganhe a possibilidade
                de fazer uma{' '}
                <span className="rounded bg-[#FDE68A] px-1 py-[1px] text-[#231812]">
                  renda extra
                </span>{' '}
                sem precisar sair de casa ou investir em uma estrutura profissional.
              </p>

              <div className="mt-7 flex flex-col items-center sm:items-start gap-3">
                <CheckoutButton
                  label="QUERO ACESSAR"
                  onUnconfiguredClick={handleUnconfiguredCheckout}
                />
                <p className="text-xs sm:text-[13px] font-medium text-[#5A463A]">
                  Pagamento único • Acesso digital • Sem mensalidade
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CARROSSEL DE FOTOS — 3 IMAGENS */}
        <section
          id="fotos"
          className="border-t border-[#E7DCCD] bg-[#F2EAE0] px-4 py-12 sm:px-6 sm:py-16"
        >
          <div className="mx-auto max-w-[1120px]">
            <div className="mx-auto mb-8 max-w-2xl text-center">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#231812]">
                Ideias de lanches simples que você consegue preparar de forma rápida sem perder horas na cozinha
              </h2>
              <p className="mt-2.5 text-[15px] sm:text-base text-[#5A463A]">
                Deslize para o lado ou use as setas para conferir as categorias.
              </p>
            </div>

            <PhotoCarousel />
          </div>
        </section>

        {/* 5. IDEAL PARA VOCÊ QUE DESEJA */}
        <section className="px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-[1000px]">
            <h2 className="text-center text-2xl sm:text-[32px] font-extrabold leading-tight tracking-tight text-[#231812]">
              Esse material é ideal para você que deseja:
            </h2>

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {IDEAL_FOR_ITEMS.map((item, index) => (
                <div
                  key={item}
                  className="flex flex-col justify-between rounded-xl bg-white p-5 sm:p-6 border border-[#E5D9C8]"
                >
                  <span className="text-xs font-bold text-[#9A3F0D] tabular-nums">
                    0{index + 1}
                  </span>
                  <p className="mt-3 text-[15px] sm:text-base font-semibold leading-snug text-[#231812]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. HEADLINE DE URGÊNCIA + BOTÃO */}
        <section className="bg-[#261810] px-4 py-14 sm:px-6 sm:py-20 text-[#FAF6F0]">
          <div className="mx-auto max-w-[720px] text-center">
            <h2 className="text-[clamp(1.65rem,4vw,2.35rem)] font-extrabold leading-[1.18] tracking-tight text-[#FAF6F0]">
              Veja tudo o que você vai receber ao adquirir seu material!
            </h2>

            <div className="mt-8">
              <PhotoCarousel
                slides={MATERIAL_SLIDES}
                theme="dark"
                showCaption={false}
                aspectClass="aspect-[16/9]"
              />
            </div>

            <p className="mx-auto mt-8 max-w-[52ch] text-base sm:text-lg leading-relaxed text-[#E7D8C9]">
              Tenha acesso ao material completo por apenas {PRODUCT_PRICE_DISPLAY} e descubra
              diversas possibilidades para começar.
            </p>

            <div className="mt-8 flex justify-center">
              <CheckoutButton
                label="Comece hoje mesmo!"
                onUnconfiguredClick={handleUnconfiguredCheckout}
              />
            </div>

            <p className="mt-4 text-xs sm:text-[13px] font-medium text-[#D8C6B4]">
              Pagamento único • Acesso digital • Sem mensalidade
            </p>
          </div>
        </section>

        {/* 7. BENEFÍCIOS DO PRODUTO */}
        <section
          id="beneficios"
          className="px-4 py-14 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-[1040px]">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl sm:text-[32px] font-extrabold leading-tight tracking-tight text-[#231812]">
                Muito mais praticidade para tirar suas ideias do papel!
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFIT_ITEMS.map((benefit) => {
                const Icon = BENEFIT_ICONS[benefit.id as keyof typeof BENEFIT_ICONS] ?? ChefHat;
                return (
                  <article
                    key={benefit.id}
                    className="rounded-xl bg-[#F2EAE0]/75 p-6 border border-[#E2D6C5]"
                  >
                    <div
                      className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FDE68A]/75 text-[#9A3F0D]"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold leading-snug text-[#231812]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#5A463A]">
                      {benefit.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. PLANO — APENAS UM */}
        <section
          id="oferta"
          className="border-t border-[#E7DCCD] bg-[#F2EAE0] px-4 py-14 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-[520px]">
            <div className="rounded-2xl bg-white p-6 sm:p-9 border border-[#DFD2C0] shadow-[0_18px_40px_-20px_rgba(35,24,18,0.18)]">
              <div className="text-center">
                <h2 className="text-base sm:text-lg font-extrabold tracking-tight text-[#9A3F0D]">
                  ACESSO COMPLETO — +45 IDEIAS DE LANCHES
                </h2>

                <div className="mt-5 pb-6 border-b border-[#EDE3D5]">
                  <p className="text-5xl sm:text-[56px] font-extrabold leading-none tracking-tight text-[#231812] tabular-nums">
                    {PRODUCT_PRICE_DISPLAY}
                  </p>
                  <p className="mt-2.5 flex items-center justify-center gap-1.5 text-sm font-medium text-[#5A463A]">
                    <Clock className="h-4 w-4 text-[#D95B16]" aria-hidden="true" />
                    <span>Pagamento único</span>
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5">
                {PLAN_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D95B16]/12 text-[#D95B16]"
                      aria-hidden="true"
                    >
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    </span>
                    <span className="text-[15px] sm:text-base font-medium leading-snug text-[#231812]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <CheckoutButton
                  label="QUERO GARANTIR MEU ACESSO"
                  onUnconfiguredClick={handleUnconfiguredCheckout}
                  variant="light-surface"
                  fullWidth
                />
                <p className="mt-3.5 text-center text-xs sm:text-[13px] font-medium text-[#5A463A]">
                  Pagamento único de {PRODUCT_PRICE_DISPLAY}. Sem mensalidades.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ — PERGUNTAS FREQUENTES */}
        <section id="duvidas" className="px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-[740px]">
            <h2 className="mb-8 text-center text-2xl sm:text-[32px] font-extrabold leading-tight tracking-tight text-[#231812]">
              Perguntas frequentes
            </h2>

            <FaqAccordion />
          </div>
        </section>
      </main>

      {/* 10. RODAPÉ */}
      <footer className="border-t border-[#E2D6C5] bg-[#F2EAE0] px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-[1040px] text-center">
          <p className="text-[15px] font-bold text-[#231812]">{PRODUCT_NAME}</p>
          <p className="mt-2 text-xs sm:text-[13px] text-[#5A463A]">
            Produto digital. As informações e ideias apresentadas têm caráter informativo e não garantem resultados financeiros.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-[13px] font-semibold text-[#5A463A]">
            {isValidExternalUrl(PRIVACY_POLICY_URL) ? (
              <a
                href={PRIVACY_POLICY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#231812] hover:underline underline-offset-4 transition-colors"
              >
                Política de Privacidade
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleLegalClick('Política de Privacidade', PRIVACY_POLICY_URL)}
                className="hover:text-[#231812] hover:underline underline-offset-4 transition-colors cursor-pointer"
              >
                Política de Privacidade
              </button>
            )}

            <span aria-hidden="true" className="text-[#C7B6A1]">
              ·
            </span>

            {isValidExternalUrl(TERMS_OF_USE_URL) ? (
              <a
                href={TERMS_OF_USE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#231812] hover:underline underline-offset-4 transition-colors"
              >
                Termos de Uso
              </a>
            ) : (
              <button
                type="button"
                onClick={() => handleLegalClick('Termos de Uso', TERMS_OF_USE_URL)}
                className="hover:text-[#231812] hover:underline underline-offset-4 transition-colors cursor-pointer"
              >
                Termos de Uso
              </button>
            )}
          </div>

          <p className="mt-5 text-xs text-[#6B5648]">
            © {currentYear} {PRODUCT_NAME}. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      <InfoModal
        isOpen={modal.isOpen}
        title={modal.title}
        message={modal.message}
        onClose={closeModal}
      />
    </div>
  );
}

import salgadosImg from '../assets/images/carrossel_salgados.webp';
import bolosDocesImg from '../assets/images/carrossel_bolos_doces.webp';
import tortasPaesImg from '../assets/images/carrossel_tortas_paes.webp';
import materialSlide1Img from '../assets/images/material_slide_1.webp';
import materialSlide2Img from '../assets/images/material_slide_2.webp';
import materialSlide3Img from '../assets/images/material_slide_3.webp';

export const HERO_BULLETS = [
  'Mais de 45 ideias de lanches para preparar e vender.',
  'Receitas organizadas para facilitar sua produção.',
  'Opções de salgados, bolos, doces, tortas e muito mais.',
  'Ideias para começar a vender sem precisar de uma estrutura profissional.',
  'Um material prático para consultar sempre que precisar de inspiração.',
] as const;

export interface CarouselSlide {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  alt: string;
  width: number;
  height: number;
  objectClass?: string;
  fitClass?: 'object-cover' | 'object-contain';
}

export const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'salgados',
    title: 'Salgados assados e fritos',
    description: 'Seleção com coxinhas, empadinhas, esfihas e enroladinhos dourados.',
    imageSrc: salgadosImg,
    alt: 'Travessa branca repleta de salgados caseiros assados dourados: empadinhas e pãezinhos recheados de carne e ervas',
    width: 736,
    height: 1104,
    objectClass: 'object-[50%_58%]',
  },
  {
    id: 'bolos-doces',
    title: 'Bolos, biscoitos e doces caseiros',
    description: 'Bolos fofinhos, bolinhos, biscoitos amanteigados e doces para o café da tarde.',
    imageSrc: bolosDocesImg,
    alt: 'Bolo caseiro de cenoura com cobertura cremosa de chocolate e granulado servido em embalagem para venda',
    width: 900,
    height: 1200,
    objectClass: 'object-[50%_72%]',
  },
  {
    id: 'tortas-paes',
    title: 'Tortas salgadas, pães e lanches práticos',
    description: 'Tortas de liquidificador, pães recheados e opções fáceis para variar o cardápio.',
    imageSrc: tortasPaesImg,
    alt: 'Pão caseiro dourado e fatiado recheado com presunto e queijo derretido sobre tábua de madeira',
    width: 960,
    height: 960,
    objectClass: 'object-[50%_55%]',
  },
];

export const MATERIAL_SLIDES: CarouselSlide[] = [
  {
    id: 'material-pagina-1',
    title: 'Receitas de Torta Salgada e Enroladinho',
    description: 'Página interna do material com ingredientes, modo de preparo e dicas para vender.',
    imageSrc: materialSlide1Img,
    alt: 'Página interna do material digital mostrando as receitas 9. Torta de liquidificador e 10. Enroladinho de salsicha, com ingredientes, modo de preparo e dicas para vender',
    width: 960,
    height: 541,
    objectClass: 'object-center',
    fitClass: 'object-contain',
  },
  {
    id: 'material-pagina-2',
    title: 'Receitas de Bolo de Laranja e Bolo de Chocolate',
    description: 'Página interna do material com ingredientes, modo de preparo e dicas para vender.',
    imageSrc: materialSlide2Img,
    alt: 'Página interna do material digital mostrando as receitas 3. Bolo de laranja aromático e 4. Bolo de chocolate fofinho, com ingredientes, modo de preparo e dicas para vender',
    width: 960,
    height: 539,
    objectClass: 'object-center',
    fitClass: 'object-contain',
  },
  {
    id: 'material-pagina-3',
    title: 'Dicas gerais para vender tortas',
    description: 'Página interna do material com orientações sobre cortes, variedade, custos, encomendas e apresentação.',
    imageSrc: materialSlide3Img,
    alt: 'Página interna do material digital mostrando dicas gerais para vender tortas: cortes, variedade, custos, encomendas, apresentação e segurança',
    width: 960,
    height: 539,
    objectClass: 'object-center',
    fitClass: 'object-contain',
  },
];

export const IDEAL_FOR_ITEMS = [
  'Começar a ganhar uma renda extra trabalhando em casa.',
  'Ter ideias de lanches diferentes para preparar e vender.',
  'Aproveitar suas habilidades na cozinha para ganhar dinheiro.',
  'Começar um pequeno negócio de lanches.',
  'Ter mais opções para oferecer aos clientes.',
  'Preparar lanches deliciosos sem complicar a rotina.',
] as const;

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
}

export const BENEFIT_ITEMS: BenefitItem[] = [
  {
    id: 'ideias',
    title: '+45 ideias de lanches',
    description: 'Tenha várias opções para escolher o que preparar e oferecer aos seus clientes.',
  },
  {
    id: 'diversidade',
    title: 'Diversidade de receitas',
    description: 'Encontre opções de salgados, frituras, pães, bolos, doces e tortas.',
  },
  {
    id: 'organizacao',
    title: 'Mais facilidade na organização',
    description: 'Menos tempo procurando receitas, mais facilidade para preparar!',
  },
  {
    id: 'renda',
    title: 'Possibilidades de renda extra',
    description: 'Comece a transformar seu talento na cozinha em uma fonte de renda!',
  },
  {
    id: 'digital',
    title: 'Material digital',
    description: 'Consulte as receitas pelo celular, tablet ou computador.',
  },
  {
    id: 'investimento',
    title: 'Investimento acessível',
    description: 'Tenha acesso ao material completo por apenas R$ 9,90, em pagamento único.',
  },
];

export const PLAN_ITEMS = [
  'Material digital com mais de 45 ideias de lanches.',
  'Receitas organizadas por categorias.',
  'Opções doces e salgadas.',
  'Acesso para consultar pelo celular ou computador.',
] as const;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'receber',
    question: '1. Como vou receber o material?',
    answer:
      'O material é digital e será disponibilizado conforme as instruções apresentadas após a confirmação da compra.',
  },
  {
    id: 'experiencia',
    question: '2. Preciso ter experiência na cozinha?',
    answer:
      'Não necessariamente. O material foi pensado para apresentar ideias que podem servir como ponto de partida para quem deseja começar.',
  },
  {
    id: 'celular',
    question: '3. Posso acessar pelo celular?',
    answer:
      'Sim. Por ser digital, o material pode ser consultado em dispositivos compatíveis, como celular, tablet e computador.',
  },
  {
    id: 'mensalidade',
    question: '4. O pagamento é mensal?',
    answer: 'Não. O valor é de R$ 9,90 em pagamento único.',
  },
  {
    id: 'vender',
    question: '5. Posso utilizar as receitas para vender?',
    answer:
      'Sim. As ideias foram reunidas com o objetivo de ajudar você a preparar lanches para comercialização.',
  },
  {
    id: 'ganhos',
    question: '6. Vou conseguir ganhar dinheiro com as receitas?',
    answer:
      'O material oferece ideias para ajudar você a começar. Os resultados dependem de fatores como dedicação, custos, qualidade dos produtos, precificação e estratégias de venda. Não existe garantia de ganhos.',
  },
];

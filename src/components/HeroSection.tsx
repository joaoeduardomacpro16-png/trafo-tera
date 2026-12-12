import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const HERO_IMAGE = '/src/assets/images/hero_industrial_transformers_1796983331857.jpg';

const KEY_HIGHLIGHTS = [
  { label: 'Faixa de Potência', value: '5 kVA a 500 kVA' },
  {
    label: 'Tensões Padronizadas',
    value: '220V, 380V, 440V, 480V ou conforme a sua necessidade',
  },
  {
    label: 'Aplicação',
    value: 'Industrial, sistema fotovoltaico, carregadores de bateria e painéis elétricos',
  },
  { label: 'Projetos Específicos', value: 'Sob Consulta Técnica' },
];

export const HeroSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="inicio" className="relative bg-white">
      {/* Banner principal */}
      <div className="relative min-h-[540px] lg:min-h-[620px] w-full overflow-hidden bg-neutral-950">
        {!imgError ? (
          <img
            src={HERO_IMAGE}
            alt="Linha fabril de transformadores de baixa tensão industriais"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <div
            className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-red-950"
            aria-hidden="true"
          />
        )}

        {/* Scrim de contraste medido para legibilidade WCAG AA+ */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-neutral-950/90 via-neutral-950/75 to-neutral-950/35"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex min-h-[540px] lg:min-h-[620px] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs sm:text-sm font-semibold tracking-wider text-red-400 uppercase">
              Fabricação · Comercialização · Fornecimento Industrial
            </p>

            <h1
              className="font-display font-extrabold tracking-tight text-white leading-[1.08]"
              style={{
                fontSize: 'clamp(2rem, 4.2vw, 3.6rem)',
                textWrap: 'balance',
              }}
            >
              SOLUÇÕES EM TRANSFORMADORES DE BAIXA TENSÃO
            </h1>

            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-200">
              Tecnologia, segurança e eficiência energética para atender às necessidades da sua
              indústria.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href="#orcamento"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-red-600 px-6 py-3 text-sm font-bold tracking-wide text-white transition-all duration-150 hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
              >
                SOLICITAR ORÇAMENTO
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#produtos"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold tracking-wide text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                CONHEÇA NOSSOS PRODUTOS
                <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Faixa estrutural de dados-chave (4 colunas abaixo do banner) */}
      <div className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-neutral-200 lg:grid-cols-4 lg:divide-y-0">
          {KEY_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="px-4 py-5 sm:px-6 lg:px-8">
              <p className="text-xs font-medium text-neutral-500">{item.label}</p>
              <p className="mt-1 font-mono text-sm sm:text-base font-semibold text-neutral-900 tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

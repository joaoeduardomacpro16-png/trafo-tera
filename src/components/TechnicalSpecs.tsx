import React from 'react';
import { motion } from 'motion/react';
import { Check, SlidersHorizontal, MessageCircle } from 'lucide-react';
import { TECHNICAL_SPECS, buildWhatsAppUrl } from '../config/company';

export const TechnicalSpecs: React.FC = () => {
  const technicalConsultUrl = buildWhatsAppUrl(
    'Olá! Gostaria de realizar uma consulta técnica para definir frequência, número de fases, tipo de ligação, classe de isolação e grau de proteção de um transformador de baixa tensão.'
  );

  return (
    <section
      id="especificacoes"
      className="border-y border-neutral-200 bg-neutral-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Coluna esquerda: Resumo técnico */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-wider text-red-600 uppercase">
              Engenharia & Parâmetros de Projeto
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Características Técnicas Configuráveis
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              Nossos transformadores de baixa tensão cobrem potências padronizadas de{' '}
              <strong className="font-semibold text-neutral-900">5 kVA até 500 kVA</strong> nas
              tensões de{' '}
              <strong className="font-semibold text-neutral-900">
                220V, 380V, 440V, 480V ou conforme a sua necessidade
              </strong>
              , atendendo aplicações industriais e comerciais com total precisão.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              Parâmetros construtivos e elétricos específicos — como frequência, número de fases,
              tipo de ligação, classe de isolação e grau de proteção — são dimensionados sob medida
              pela nossa equipe técnica conforme a necessidade da sua instalação.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={technicalConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Solicitar Consulta Técnica
              </a>
              <a
                href="#orcamento"
                className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-md border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-800 transition-colors hover:border-neutral-400 hover:bg-neutral-50"
              >
                Especificar no Orçamento
              </a>
            </div>
          </motion.div>

          {/* Coluna direita: Tabela limpa de especificações */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 overflow-hidden rounded-lg border border-neutral-200 bg-white"
          >
            <div className="border-b border-neutral-200 bg-neutral-900 px-6 py-4 text-white flex items-center justify-between gap-4">
              <h3 className="font-display text-sm sm:text-base font-bold tracking-wide">
                Ficha Técnica de Referência
              </h3>
              <span className="font-mono text-xs text-neutral-300 tabular-nums">
                BT · 5–500 kVA
              </span>
            </div>

            <div className="divide-y divide-neutral-200">
              {TECHNICAL_SPECS.map((spec) => (
                <div
                  key={spec.id}
                  className="grid grid-cols-1 gap-2 px-6 py-4 sm:grid-cols-12 sm:items-center sm:gap-4"
                >
                  <div className="sm:col-span-5">
                    <p className="text-sm font-semibold text-neutral-900">{spec.parameter}</p>
                    <p className="mt-0.5 text-xs text-neutral-500">{spec.note}</p>
                  </div>

                  <div className="sm:col-span-7 flex flex-wrap items-center justify-between gap-2 sm:justify-end sm:text-right">
                    <span className="font-mono text-sm font-semibold text-neutral-900 tabular-nums">
                      {spec.value}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium ${
                        spec.status === 'confirmado' ? 'text-neutral-700' : 'text-red-600'
                      }`}
                    >
                      {spec.status === 'confirmado' ? (
                        <Check className="h-3.5 w-3.5 text-neutral-700 shrink-0" aria-hidden="true" />
                      ) : (
                        <SlidersHorizontal
                          className="h-3.5 w-3.5 text-red-600 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      {spec.status === 'confirmado' ? 'Linha padrão' : 'Configurável'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

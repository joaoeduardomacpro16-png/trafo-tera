import React from 'react';
import { motion } from 'motion/react';
import { COMPANY_CONFIG } from '../config/company';

const ABOUT_PILLARS = [
  {
    number: '01.',
    title: 'História da Empresa',
    description:
      'Construída com foco exclusivo em soluções de energia em baixa tensão, nossa trajetória é guiada pela engenharia responsável, aprimoramento contínuo de processos e relacionamento sólido com clientes em todo o país.',
  },
  {
    number: '02.',
    title: 'Experiência no Mercado',
    description:
      'Atuação consolidada no fornecimento para indústrias, construtoras, integradores de painéis elétricos e estabelecimentos comerciais que exigem previsibilidade de entrega e confiabilidade técnica.',
  },
  {
    number: '03.',
    title: 'Qualidade dos Produtos',
    description:
      'Matéria-prima selecionada, controle rigoroso em cada etapa produtiva e inspeção individual antes do embarque asseguram desempenho estável em toda a linha de 5 kVA a 500 kVA.',
  },
  {
    number: '04.',
    title: 'SEGURANÇA E CONFORMIDADE NORMATIVA',
    description:
      'Projetos desenvolvidos em rigorosa conformidade com as normas técnicas ABNT NBR aplicáveis, priorizando a segurança dos operadores e a proteção dos equipamentos conectados.',
  },
  {
    number: '05.',
    title: 'Atendimento Personalizado',
    description:
      'Cada solicitação é analisada de forma consultiva para indicar a potência em kVA e a configuração de tensão (220V, 380V, 440V, 480V ou conforme a sua necessidade) mais adequada à realidade operacional da sua empresa.',
  },
  {
    number: '06.',
    title: 'Suporte Técnico',
    description:
      'Acompanhamento próximo desde o dimensionamento inicial até a especificação de instalação, oferecendo orientação ágil e direta entre sua equipe de engenharia e nossos especialistas.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="sobre"
      className="border-t border-neutral-200 bg-neutral-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end border-b border-neutral-200 pb-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-red-600 uppercase">
              Sobre Nós · {COMPANY_CONFIG.legalName}
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Estrutura Industrial Dedicada à Confiabilidade Elétrica
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-neutral-600">
              Fabricamos e comercializamos transformadores de baixa tensão com foco absoluto em
              segurança operacional, agilidade no atendimento técnico e longevidade dos equipamentos.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {ABOUT_PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: Math.min((index % 3) * 0.06, 0.18),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col rounded-lg border border-neutral-200 bg-white p-6"
            >
              <span className="font-mono text-sm font-bold text-red-600 tabular-nums">
                {pillar.number}
              </span>
              <h3 className="mt-2 font-display text-lg font-bold text-neutral-900">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

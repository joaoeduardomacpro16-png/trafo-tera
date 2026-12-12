import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BatteryCharging, Check, FileText, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/company';

interface BatteryChargersSectionProps {
  onRequestQuote: () => void;
}

const CHARGER_IMAGE = '/assets/aistudio/carregadores_ev_sem_marca_800x600_9d2a0e3f.png';

const CHARGER_HIGHLIGHTS = [
  'Aplicações residenciais, comerciais e industriais com alta eficiência',
  'Recarga rápida e convencional de veículos elétricos e eletropostos',
  'Sistemas dedicados para carregamento de empilhadeiras elétricas',
  'Controle de carga, segurança e atendimento a diferentes níveis de potência',
];

export const BatteryChargersSection: React.FC<BatteryChargersSectionProps> = ({
  onRequestQuote,
}) => {
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Gostaria de solicitar um orçamento e informações técnicas sobre Carregadores de Baterias – TRAFOTERA.'
  );

  return (
    <section
      id="carregadores"
      className="bg-white py-20 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Coluna de texto */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-wider text-red-600 uppercase">
              Energia CC Industrial · Soluções Sob Medida
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              CARREGADORES DE BATERIAS – TRAFOTERA
            </h2>

            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              A TRAFOTERA oferece soluções em carregadores de baterias com tecnologia de alta
              eficiência, desenvolvidos para aplicações residenciais, comerciais e industriais.
              Equipamentos para recarga rápida e convencional de veículos elétricos, eletropostos e
              sistemas de carregamento de empilhadeiras elétricas. Projetados para proporcionar
              desempenho, segurança, controle de carga e confiabilidade, atendendo diferentes níveis
              de potência e necessidades de operação.
            </p>

            <ul className="mt-6 space-y-3 border-t border-neutral-200 pt-6">
              {CHARGER_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-neutral-700">
                  <Check className="mt-0.5 h-4 w-4 text-red-600 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-red-600 px-6 py-3 text-sm font-bold tracking-wide text-white transition-colors duration-150 hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                SOLICITAR ORÇAMENTO
              </a>

              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-neutral-300 bg-white px-5 py-3 text-sm font-semibold text-neutral-800 transition-colors hover:border-neutral-400 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              >
                <FileText className="h-4 w-4 text-neutral-600 shrink-0" aria-hidden="true" />
                Preencher no formulário
              </button>
            </div>
          </motion.div>

          {/* Coluna da foto em destaque com efeito de surgimento após a rolagem */}
          <div className="lg:col-span-6">
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 36, scale: 0.92, filter: 'blur(8px)' }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm"
            >
              {/* Barra superior de destaque industrial */}
              <motion.div
                initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="h-1.5 w-full origin-left bg-red-600"
                aria-hidden="true"
              />

              {!imgError ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                  <img
                    src={CHARGER_IMAGE}
                    alt="Carregadores de baterias e eletropostos TRAFOTERA em vermelho e branco para veículos elétricos"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-neutral-50 p-8 text-neutral-500">
                  <BatteryCharging className="h-14 w-14 text-red-600" aria-hidden="true" />
                  <p className="mt-3 text-sm font-semibold text-neutral-800">
                    Carregadores de Bateria Industriais
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-100 bg-neutral-50 px-5 py-3.5 text-xs text-neutral-600">
                <span className="font-semibold text-neutral-900">
                  Veículos Elétricos · Eletropostos · Empilhadeiras
                </span>
                <span className="font-mono font-semibold text-red-600 tabular-nums">
                  TRAFOTERA
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

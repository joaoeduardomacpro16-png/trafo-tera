import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, FileText, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/company';

interface BatteryChargersSectionProps {
  onRequestQuote: () => void;
}

export interface ChargerSlide {
  image: string;
  alt?: string;
  fit?: 'cover' | 'contain';
}

const DEFAULT_INTERVAL_MS = 4000;

const DEFAULT_SLIDES: ChargerSlide[] = [
  {
    image: '/assets/aistudio/carregadores_ev_sem_marca_800x600_9d2a0e3f.png',
    alt: 'Carregadores de baterias e eletropostos TRAFOTERA em vermelho e branco para veículos elétricos',
    fit: 'contain',
  },
  {
    image: '/src/assets/images/charger_ev_eletroposto_1797293363148.jpg',
    alt: 'Eletroposto comercial com carregadores rápidos para veículos elétricos',
    fit: 'cover',
  },
  {
    image: '/src/assets/images/charger_forklift_station_1797293362858.jpg',
    alt: 'Estação industrial de carregamento para empilhadeiras elétricas',
    fit: 'cover',
  },
];

const CHARGER_HIGHLIGHTS = [
  {
    label: 'Aplicações',
    value: 'Residenciais, comerciais e industriais com alta eficiência',
  },
  {
    label: 'Veículos Elétricos',
    value: 'Recarga rápida e convencional e eletropostos',
  },
  {
    label: 'Empilhadeiras',
    value: 'Sistemas dedicados para carregamento de empilhadeiras elétricas',
  },
  {
    label: 'Controle & Segurança',
    value: 'Desempenho, controle de carga e confiabilidade em diferentes potências',
  },
];

function normalizeSlidesPayload(raw: unknown): { slides: ChargerSlide[]; intervalMs: number } | null {
  if (!raw) return null;

  const rawList = Array.isArray(raw)
    ? raw
    : typeof raw === 'object' && raw !== null && Array.isArray((raw as { slides?: unknown }).slides)
      ? (raw as { slides: unknown[] }).slides
      : null;

  if (!rawList) return null;

  const parsed: ChargerSlide[] = rawList
    .map<ChargerSlide | null>((entry, idx) => {
      if (typeof entry === 'string' && entry.trim()) {
        return {
          image: entry.trim(),
          alt: `Carregadores de baterias Trafo Tera - Slide ${idx + 1}`,
        };
      }
      if (typeof entry === 'object' && entry !== null) {
        const obj = entry as { image?: unknown; alt?: unknown; fit?: unknown };
        if (typeof obj.image === 'string' && obj.image.trim()) {
          return {
            image: obj.image.trim(),
            alt:
              typeof obj.alt === 'string' && obj.alt.trim()
                ? obj.alt.trim()
                : `Carregadores de baterias Trafo Tera - Slide ${idx + 1}`,
            fit: obj.fit === 'contain' ? 'contain' : 'cover',
          };
        }
      }
      return null;
    })
    .filter((item): item is ChargerSlide => item !== null);

  if (parsed.length === 0) return null;

  const customInterval =
    !Array.isArray(raw) &&
    typeof raw === 'object' &&
    raw !== null &&
    typeof (raw as { intervalMs?: unknown }).intervalMs === 'number' &&
    (raw as { intervalMs: number }).intervalMs >= 1500
      ? (raw as { intervalMs: number }).intervalMs
      : DEFAULT_INTERVAL_MS;

  return { slides: parsed, intervalMs: customInterval };
}

export const BatteryChargersSection: React.FC<BatteryChargersSectionProps> = ({
  onRequestQuote,
}) => {
  const [slides, setSlides] = useState<ChargerSlide[]>(DEFAULT_SLIDES);
  const [intervalMs, setIntervalMs] = useState<number>(DEFAULT_INTERVAL_MS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timerTick, setTimerTick] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let active = true;
    fetch('/charger-slides.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        const normalized = normalizeSlidesPayload(data);
        if (normalized) {
          setSlides((prev) =>
            JSON.stringify(prev) === JSON.stringify(normalized.slides) ? prev : normalized.slides
          );
          setIntervalMs((prev) =>
            prev === normalized.intervalMs ? prev : normalized.intervalMs
          );
          setCurrentIndex((prev) => (prev >= normalized.slides.length ? 0 : prev));
        }
      })
      .catch(() => {
        // Mantém DEFAULT_SLIDES se charger-slides.json não estiver acessível
      });

    return () => {
      active = false;
    };
  }, []);

  // Pré-carrega e decodifica todas as imagens dos slides para evitar delay na primeira troca
  useEffect(() => {
    slides.forEach((slide) => {
      if (!slide.image) return;
      const img = new Image();
      img.src = slide.image;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {
          // Ignora erro de decodificação caso a imagem falhe
        });
      }
    });
  }, [slides]);

  const totalSlides = slides.length;

  const goToSlide = useCallback(
    (index: number) => {
      if (totalSlides <= 1) return;
      setCurrentIndex(((index % totalSlides) + totalSlides) % totalSlides);
      setTimerTick((t) => t + 1);
    },
    [totalSlides]
  );

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
    setTimerTick((t) => t + 1);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    setTimerTick((t) => t + 1);
  }, [totalSlides]);

  useEffect(() => {
    if (totalSlides <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [totalSlides, intervalMs, timerTick]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta > 0) {
        goToNext();
      } else {
        goToPrev();
      }
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Gostaria de solicitar um orçamento e informações técnicas sobre Carregadores de Baterias – TRAFOTERA.'
  );

  return (
    <section id="carregadores" className="relative bg-white">
      {/* Carrossel principal de Carregadores de Baterias idêntico ao banner principal */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Destaques em Carregadores de Baterias TRAFOTERA"
        className="relative w-full overflow-hidden bg-neutral-950 md:aspect-[16/9] md:min-h-[470px] lg:min-h-[420px] md:max-h-[calc(100vh-76px)]"
      >
        {/* Palco das imagens: 16:9 sem cortes no mobile e tela cheia no desktop */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-950 md:absolute md:inset-0 md:aspect-auto md:h-full"
        >
          {slides.map((slide, index) => {
            const isActive = index === currentIndex;
            const hasFailed = Boolean(failedImages[slide.image]);
            return (
              <div
                key={`${slide.image}-${index}`}
                aria-hidden={!isActive}
                className={`absolute inset-0 will-change-[opacity] transition-opacity ease-out ${
                  shouldReduceMotion ? 'duration-0' : 'duration-700'
                } ${isActive ? 'z-[1] opacity-100' : 'z-0 opacity-0 pointer-events-none'}`}
              >
                {!hasFailed ? (
                  slide.fit === 'contain' ? (
                    <div className="relative h-full w-full">
                      <img
                        src={slide.image}
                        alt=""
                        aria-hidden="true"
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full scale-105 object-cover object-center blur-md"
                      />
                      <img
                        src={slide.image}
                        alt={slide.alt || 'Carregadores de baterias TRAFOTERA'}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [slide.image]: true }))
                        }
                        className="absolute inset-0 h-full w-full object-contain object-center [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]"
                      />
                    </div>
                  ) : (
                    <img
                      src={slide.image}
                      alt={slide.alt || 'Carregadores de baterias TRAFOTERA'}
                      loading="eager"
                      decoding={index === 0 ? 'sync' : 'async'}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [slide.image]: true }))
                      }
                      className={`h-full w-full object-cover object-center ${
                        shouldReduceMotion
                          ? ''
                          : 'transition-transform duration-[4000ms] ease-out ' +
                            (isActive ? 'scale-100' : 'scale-[1.03]')
                      }`}
                    />
                  )
                ) : (
                  <div
                    className="h-full w-full bg-gradient-to-br from-neutral-900 via-neutral-800 to-red-950"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}

          {/* Gradiente discreto na base do palco mobile para leitura dos controles */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-neutral-950/75 to-transparent md:hidden"
            aria-hidden="true"
          />

          {/* Setas laterais de navegação */}
          {totalSlides > 1 && (
            <>
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Slide anterior de carregadores"
                className="absolute bottom-2.5 left-3 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-neutral-950/60 text-white backdrop-blur-sm transition-colors duration-150 hover:border-red-500 hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:bottom-4 md:left-4 md:h-11 md:w-11 lg:left-6"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Próximo slide de carregadores"
                className="absolute bottom-2.5 right-3 z-30 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-neutral-950/60 text-white backdrop-blur-sm transition-colors duration-150 hover:border-red-500 hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:bottom-4 md:right-4 md:h-11 md:w-11 lg:right-6"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* Indicadores inferiores */}
              <div
                role="tablist"
                aria-label="Seleção de imagem dos carregadores de baterias"
                className="absolute bottom-2.5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 md:bottom-5"
              >
                {slides.map((slide, index) => {
                  const isActive = index === currentIndex;
                  return (
                    <button
                      key={`${slide.image}-${index}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Ir para a imagem ${index + 1} de ${totalSlides}`}
                      onClick={() => goToSlide(index)}
                      className="flex min-h-[32px] items-center justify-center px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded md:min-h-[36px]"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${
                          isActive ? 'w-8 bg-red-600' : 'w-2.5 bg-white/60 hover:bg-white/95'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Scrim de contraste medido para legibilidade WCAG AA+ no desktop */}
        <div
          className="pointer-events-none absolute inset-0 z-10 hidden bg-gradient-to-r from-neutral-950/90 via-neutral-950/65 to-neutral-950/20 md:block"
          aria-hidden="true"
        />

        {/* Conteúdo textual fixo: abaixo da foto no mobile e sobreposto à esquerda no desktop */}
        <div className="relative z-20 flex w-full flex-col justify-center bg-neutral-950 px-4 pt-6 pb-8 md:absolute md:inset-0 md:bg-transparent md:px-0 md:py-10">
          <div className="w-full md:pl-3 md:pr-4 lg:pl-4">
            <div className="max-w-2xl">
              <p className="mb-2.5 text-xs sm:text-sm font-semibold tracking-wider text-red-400 uppercase md:mb-3">
                Energia CC Industrial · Soluções Sob Medida
              </p>

              <h2
                className="font-display font-extrabold tracking-tight text-white leading-[1.08]"
                style={{
                  fontSize: 'clamp(1.65rem, 4vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                CARREGADORES DE BATERIAS – TRAFOTERA
              </h2>

              <p className="mt-3.5 max-w-xl text-sm sm:text-base font-bold leading-relaxed text-white drop-shadow-sm md:mt-4">
                A TRAFOTERA oferece soluções em carregadores de baterias com tecnologia de alta
                eficiência, desenvolvidos para aplicações residenciais, comerciais e industriais.
                Equipamentos para recarga rápida e convencional de veículos elétricos, eletropostos
                e sistemas de carregamento de empilhadeiras elétricas. Projetados para proporcionar
                desempenho, segurança, controle de carga e confiabilidade, atendendo diferentes
                níveis de potência e necessidades de operação.
              </p>
            </div>
          </div>

          {/* Botões mantidos no mesmo alinhamento do banner principal */}
          <div className="mx-auto mt-6 w-full max-w-7xl md:mt-7 md:px-14 lg:px-16">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-md bg-red-600 px-6 py-3 text-sm font-bold tracking-wide text-white transition-all duration-150 hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                SOLICITAR ORÇAMENTO
              </a>

              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-md border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold tracking-wide text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                Preencher no formulário
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Faixa contínua de dados-chave abaixo do banner */}
      <div
        className="marquee-wrapper relative overflow-hidden border-b border-neutral-200 bg-neutral-50 py-4"
        aria-label="Destaques em carregadores de baterias Trafo Tera"
      >
        <div className="mx-auto overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]">
          <div className="animate-marquee items-center">
            {[0, 1].map((copyIndex) => (
              <div
                key={copyIndex}
                aria-hidden={copyIndex === 1}
                className="flex shrink-0 items-center"
              >
                {CHARGER_HIGHLIGHTS.map((item) => (
                  <div
                    key={`${copyIndex}-${item.label}`}
                    className="flex shrink-0 items-center gap-6 px-6 sm:px-8"
                  >
                    <span
                      className="h-2 w-2 shrink-0 rounded-full bg-red-600"
                      aria-hidden="true"
                    />
                    <div className="whitespace-nowrap">
                      <span className="text-xs font-bold tracking-wider text-red-600 uppercase">
                        {item.label}:
                      </span>{' '}
                      <span className="font-mono text-sm sm:text-base font-bold text-neutral-900 tabular-nums">
                        {item.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

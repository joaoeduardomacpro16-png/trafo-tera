import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Search, MessageCircle, FileText, Zap, RotateCcw } from 'lucide-react';
import {
  CATALOG_DESCRIPTION_TITLE,
  TRANSFORMERS_CATALOG,
  TRANSFORMER_CATEGORIES,
  type PowerCategory,
  type TransformerProduct,
  type VoltageOption,
} from '../data/transformers';
import { buildProductWhatsAppUrl } from '../config/company';

interface ProductCatalogProps {
  onSelectForQuote: (powerLabel: string, voltage?: VoltageOption) => void;
}

const ProductCardImage: React.FC<{ src: string; alt: string; powerLabel: string }> = ({
  src,
  alt,
  powerLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-neutral-100 p-6 text-neutral-500">
        <Zap className="h-10 w-10 text-red-600" aria-hidden="true" />
        <span className="mt-2 font-mono text-sm font-semibold text-neutral-700 tabular-nums">
          {powerLabel}
        </span>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-neutral-100 bg-white p-3">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </div>
  );
};

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ onSelectForQuote }) => {
  const [selectedCategory, setSelectedCategory] = useState<'todos' | PowerCategory>('todos');
  const [selectedVoltage, setSelectedVoltage] = useState<'todas' | VoltageOption>('todas');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase().replace(',', '.');
    return TRANSFORMERS_CATALOG.filter((item) => {
      if (selectedCategory !== 'todos' && item.category !== selectedCategory) {
        return false;
      }
      if (selectedVoltage !== 'todas' && !item.voltages.includes(selectedVoltage)) {
        return false;
      }
      if (q) {
        const normalizedPower = item.powerLabel.toLowerCase().replace(',', '.');
        const normalizedName = item.name.toLowerCase();
        const normalizedDesc = item.description.toLowerCase();
        const normalizedHint = item.applicationHint.toLowerCase();
        return (
          normalizedPower.includes(q) ||
          normalizedName.includes(q) ||
          normalizedDesc.includes(q) ||
          normalizedHint.includes(q)
        );
      }
      return true;
    });
  }, [selectedCategory, selectedVoltage, searchQuery]);

  const handleResetFilters = () => {
    setSelectedCategory('todos');
    setSelectedVoltage('todas');
    setSearchQuery('');
  };

  const handleQuoteFormClick = (product: TransformerProduct) => {
    const preferredVoltage = selectedVoltage !== 'todas' ? selectedVoltage : undefined;
    onSelectForQuote(product.powerLabel, preferredVoltage);
  };

  return (
    <section id="produtos" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da seção */}
        <div className="flex flex-col justify-between gap-6 border-b border-neutral-200 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-red-600 uppercase">
              Catálogo de Produtos · 5 kVA a 500 kVA
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Transformadores Trifásicos
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              Temos todas as potências a pronta entrega, de 5 kVA até 500 kVA.
            </p>
          </div>

          <div className="text-sm text-neutral-500">
            Exibindo{' '}
            <span className="font-mono font-semibold text-neutral-900 tabular-nums">
              {filteredProducts.length}
            </span>{' '}
            de{' '}
            <span className="font-mono font-semibold text-neutral-900 tabular-nums">
              {TRANSFORMERS_CATALOG.length}
            </span>{' '}
            potências disponíveis
          </div>
        </div>

        {/* Barra de filtros por categoria, tensão e busca por potência */}
        <div className="mt-8 flex flex-col gap-4 rounded-lg border border-neutral-200 bg-neutral-50 p-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Filtro por faixa de potência / categoria */}
          <div
            role="group"
            aria-label="Filtrar por faixa de potência"
            className="flex flex-wrap items-center gap-1.5"
          >
            {TRANSFORMER_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`min-h-[40px] whitespace-nowrap rounded-md px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${
                    isActive
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'bg-white text-neutral-700 border border-neutral-200 hover:border-neutral-300 hover:text-neutral-900'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Filtro por tensão + busca rápida */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div
              role="group"
              aria-label="Filtrar por tensão"
              className="inline-flex flex-wrap items-center rounded-md border border-neutral-200 bg-white p-1"
            >
              {(['todas', '220V', '380V', '440V', '480V'] as const).map((voltage) => {
                const isActive = selectedVoltage === voltage;
                return (
                  <button
                    key={voltage}
                    type="button"
                    onClick={() => setSelectedVoltage(voltage)}
                    className={`min-h-[34px] whitespace-nowrap rounded px-2.5 py-1 text-xs font-semibold transition-colors duration-150 ${
                      isActive
                        ? 'bg-neutral-900 text-white'
                        : 'text-neutral-600 hover:text-neutral-900'
                    }`}
                  >
                    {voltage === 'todas' ? 'Todas' : voltage}
                  </button>
                );
              })}
            </div>

            <div className="relative min-w-[220px]">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar potência (ex: 75 kVA)"
                aria-label="Buscar transformador por potência"
                className="h-10 w-full rounded-md border border-neutral-200 bg-white pl-9 pr-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
              />
            </div>
          </div>
        </div>

        {/* Grade de produtos */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 px-6 py-16 text-center">
            <p className="text-base font-semibold text-neutral-900">
              Nenhum transformador encontrado para os filtros aplicados.
            </p>
            <p className="mt-1 text-sm text-neutral-600">
              Ajuste sua busca ou redefina os filtros para visualizar todas as potências de 5 kVA a
              500 kVA.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => {
              const whatsappUrl = buildProductWhatsAppUrl(
                product.name,
                product.powerLabel,
                selectedVoltage
              );

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min((index % 3) * 0.06, 0.18),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:shadow-md"
                >
                  <ProductCardImage
                    src={product.image}
                    alt={`${product.name} - Transformador de baixa tensão`}
                    powerLabel={product.powerLabel}
                  />

                  <div className="flex flex-1 flex-col p-6">
                    {/* Metadados limpos sem pílulas */}
                    <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
                      <span className="font-medium text-red-600">{product.categoryLabel}</span>
                      <span className="font-mono font-semibold text-neutral-700 tabular-nums">
                        {product.voltages.join(' / ')}
                      </span>
                    </div>

                    <div className="mt-2 flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-lg font-bold text-neutral-900 leading-snug">
                        {product.name}
                      </h3>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-600">
                      <span className="font-mono text-sm font-semibold text-neutral-900 tabular-nums">
                        Potência: {product.powerLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>220V, 380V, 440V, 480V ou sob medida</span>
                    </div>

                    <p className="mt-3 text-sm font-bold text-neutral-900">
                      {CATALOG_DESCRIPTION_TITLE}
                    </p>
                    <p className="mt-1 flex-1 text-sm leading-relaxed text-neutral-600">
                      {product.description}
                    </p>

                    <div className="mt-5 border-t border-neutral-100 pt-4 flex flex-col gap-2">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-md bg-red-600 px-4 py-2.5 text-xs font-bold tracking-wide text-white transition-colors duration-150 hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        SOLICITAR ORÇAMENTO
                      </a>

                      <button
                        type="button"
                        onClick={() => handleQuoteFormClick(product)}
                        className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-neutral-200 bg-white px-3 py-2 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:bg-neutral-50 hover:text-neutral-900"
                      >
                        <FileText className="h-3.5 w-3.5 text-neutral-500 shrink-0" aria-hidden="true" />
                        Preencher no formulário
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

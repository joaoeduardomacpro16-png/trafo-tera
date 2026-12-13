import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, FileText, Zap } from 'lucide-react';
import {
  CATALOG_DESCRIPTION_TITLE,
  TRANSFORMERS_CATALOG,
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
  const handleQuoteFormClick = (product: TransformerProduct) => {
    onSelectForQuote(product.powerLabel);
  };

  return (
    <section id="produtos" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da seção */}
        <div className="border-b border-neutral-200 pb-8">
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
        </div>

        {/* Grade de produtos */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TRANSFORMERS_CATALOG.map((product, index) => {
            const whatsappUrl = buildProductWhatsAppUrl(product.name, product.powerLabel);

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
      </div>
    </section>
  );
};

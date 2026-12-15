import React from 'react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_CONFIG, buildTelUrl, buildWhatsAppUrl } from '../config/company';

const QUICK_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Produtos (5 a 500 kVA)', href: '#produtos' },
  { label: 'Informações Técnicas', href: '#especificacoes' },
  { label: 'Carregadores de Bateria', href: '#carregadores' },
  { label: 'Sobre Nós', href: '#sobre' },
  { label: 'Sistema Fotovoltaico', href: '#fotovoltaico' },
  { label: 'Solicitar Orçamento', href: '#orcamento' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="border-t-4 border-red-600 bg-neutral-950 text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Logotipo e descrição */}
          <div className="md:col-span-5">
            <BrandLogo variant="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
              {COMPANY_CONFIG.shortDescription}
            </p>
          </div>

          {/* Links rápidos */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wide text-white uppercase">
              Links Rápidos
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-neutral-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Informações de contato */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-wide text-white uppercase">
              Contato Comercial
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs font-medium text-neutral-500">WhatsApp</dt>
                <dd className="mt-0.5">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono font-semibold text-white hover:text-red-400 transition-colors tabular-nums"
                  >
                    {COMPANY_CONFIG.whatsappDisplay}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-neutral-500">Telefone</dt>
                <dd className="mt-0.5">
                  <a
                    href={buildTelUrl()}
                    className="font-mono font-semibold text-neutral-300 hover:text-white transition-colors tabular-nums"
                  >
                    {COMPANY_CONFIG.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-neutral-500">E-mail</dt>
                <dd className="mt-0.5">
                  <a
                    href={`mailto:${COMPANY_CONFIG.email}`}
                    className="text-neutral-300 hover:text-white transition-colors"
                  >
                    {COMPANY_CONFIG.email}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-neutral-500">Endereço</dt>
                <dd className="mt-0.5 text-neutral-400">{COMPANY_CONFIG.address}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-neutral-800 pt-8 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>
            © {COMPANY_CONFIG.copyrightYear} {COMPANY_CONFIG.legalName} Todos os direitos
            reservados.
          </p>
          <p>Transformadores de Baixa Tensão · 220V, 380V, 440V, 480V ou sob medida · 5 kVA a 500 kVA</p>
        </div>
      </div>
    </footer>
  );
};

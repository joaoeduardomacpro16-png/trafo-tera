import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Carregadores', href: '#carregadores' },
  { label: 'Sobre Nós', href: '#sobre' },
  { label: 'Fotovoltaico', href: '#fotovoltaico' },
  { label: 'Contato', href: '#contato' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zona 1: Logotipo */}
        <a
          href="#inicio"
          aria-label="Trafo Tera Transformadores - Página inicial"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 rounded"
        >
          <BrandLogo variant="light" />
        </a>

        {/* Zona 2: Links de navegação */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-neutral-600 transition-colors duration-150 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-600 rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Ação primária */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#orcamento"
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          >
            Solicitar Orçamento
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-neutral-200 text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-red-600 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu móvel */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegação móvel"
          className="border-t border-neutral-200 bg-white px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-red-600"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#orcamento"
              onClick={handleLinkClick}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-md bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
            >
              Solicitar Orçamento
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductCatalog } from './components/ProductCatalog';
import { TechnicalSpecs } from './components/TechnicalSpecs';
import { BatteryChargersSection } from './components/BatteryChargersSection';
import { AboutSection } from './components/AboutSection';
import { SolarTransformersSection } from './components/SolarTransformersSection';
import { QuoteSection } from './components/QuoteSection';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import type { VoltageOption } from './data/transformers';

export default function App() {
  const [selectedPower, setSelectedPower] = useState<string>('15 kVA');
  const [selectedVoltage, setSelectedVoltage] = useState<VoltageOption | undefined>(undefined);
  const [selectedNote, setSelectedNote] = useState<string>('');

  const scrollToQuote = () => {
    const el = document.getElementById('orcamento');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectForQuote = (powerLabel: string, voltage?: VoltageOption) => {
    setSelectedPower(powerLabel);
    setSelectedVoltage(voltage);
    scrollToQuote();
  };

  const handleSelectChargerQuote = () => {
    setSelectedPower('Outra potência / Sob consulta');
    setSelectedNote(
      'Solicitação de orçamento para Carregador de Bateria Industrial. Informe tensão do banco de baterias (VCC) e corrente (A) desejada.'
    );
    scrollToQuote();
  };

  const handleSelectSolarQuote = () => {
    setSelectedPower('Outra potência / Sob consulta');
    setSelectedNote(
      'Solicitação de orçamento para Transformador para Sistema Fotovoltaico. Informe a potência do inversor/usina e a tensão da rede (220V, 380V, 440V, 480V ou sob medida).'
    );
    scrollToQuote();
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Navbar />
      <main>
        <HeroSection />
        <ProductCatalog onSelectForQuote={handleSelectForQuote} />
        <TechnicalSpecs />
        <BatteryChargersSection onRequestQuote={handleSelectChargerQuote} />
        <AboutSection />
        <SolarTransformersSection onRequestQuote={handleSelectSolarQuote} />
        <QuoteSection
          preselectedPower={selectedPower}
          preselectedVoltage={selectedVoltage}
          preselectedNote={selectedNote}
        />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Clock,
} from 'lucide-react';
import { TRANSFORMERS_CATALOG, type VoltageOption } from '../data/transformers';
import { COMPANY_CONFIG, buildTelUrl, buildWhatsAppUrl } from '../config/company';

interface QuoteSectionProps {
  preselectedPower: string;
  preselectedVoltage?: VoltageOption;
  preselectedNote?: string;
}

interface QuoteFormData {
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  power: string;
  voltage: VoltageOption;
  quantity: string;
  notes: string;
}

type FormErrors = Partial<Record<keyof QuoteFormData, string>>;

function formatPhoneBR(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export const QuoteSection: React.FC<QuoteSectionProps> = ({
  preselectedPower,
  preselectedVoltage,
  preselectedNote,
}) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    power: preselectedPower || '15 kVA',
    voltage: preselectedVoltage || '220V',
    quantity: '1',
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<QuoteFormData | null>(null);

  useEffect(() => {
    if (preselectedPower) {
      setFormData((prev) => ({
        ...prev,
        power: preselectedPower,
        voltage: preselectedVoltage || prev.voltage,
      }));
      setSubmittedData(null);
    }
  }, [preselectedPower, preselectedVoltage]);

  useEffect(() => {
    if (preselectedNote) {
      setFormData((prev) => ({
        ...prev,
        notes: preselectedNote,
      }));
      setSubmittedData(null);
    }
  }, [preselectedNote]);

  const validate = (data: QuoteFormData): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 3) {
      nextErrors.fullName = 'Informe seu nome completo.';
    }
    if (!data.companyName.trim()) {
      nextErrors.companyName = 'Informe o nome da empresa.';
    }
    const phoneDigits = data.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Informe um telefone ou WhatsApp válido com DDD.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email.trim())) {
      nextErrors.email = 'Informe um e-mail corporativo ou pessoal válido.';
    }
    if (!data.power) {
      nextErrors.power = 'Selecione a potência desejada.';
    }
    const qty = Number(data.quantity);
    if (!Number.isFinite(qty) || qty < 1) {
      nextErrors.quantity = 'Informe uma quantidade mínima de 1 unidade.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...formData });
  };

  const handleFieldChange = (field: keyof QuoteFormData, value: string) => {
    const nextVal = field === 'phone' ? formatPhoneBR(value) : value;
    setFormData((prev) => ({ ...prev, [field]: nextVal }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildSubmittedWhatsAppUrl = (data: QuoteFormData): string => {
    const lines = [
      'Olá! Enviei uma solicitação de orçamento pelo site:',
      `- Nome: ${data.fullName}`,
      `- Empresa: ${data.companyName}`,
      `- Telefone/WhatsApp: ${data.phone}`,
      `- E-mail: ${data.email}`,
      `- Potência desejada: ${data.power}`,
      `- Tensão desejada: ${data.voltage}`,
      `- Quantidade: ${data.quantity}`,
      data.notes.trim() ? `- Informações adicionais: ${data.notes.trim()}` : '',
    ].filter(Boolean);
    return buildWhatsAppUrl(lines.join('\n'));
  };

  return (
    <section id="orcamento" className="bg-white py-20 sm:py-24">
      <div id="contato" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Coluna esquerda: Informações de atendimento direto */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-semibold tracking-wider text-red-600 uppercase">
              Solicitação de Orçamento & Contato
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Receba sua Proposta Comercial e Técnica
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              Preencha os dados ao lado com a potência e tensão desejadas para sua aplicação. Nossa
              equipe comercial retorna com dimensionamento, prazo e condições de fornecimento.
            </p>

            {/* Canais de contato */}
            <div className="mt-8 divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-neutral-50">
              <div className="flex items-start gap-3.5 p-4">
                <MessageCircle className="mt-0.5 h-5 w-5 text-red-600 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-neutral-500">WhatsApp Comercial</p>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-block font-mono text-sm font-semibold text-neutral-900 hover:text-red-600 transition-colors tabular-nums"
                  >
                    {COMPANY_CONFIG.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4">
                <Phone className="mt-0.5 h-5 w-5 text-red-600 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-neutral-500">Telefone</p>
                  <a
                    href={buildTelUrl()}
                    className="mt-0.5 inline-block font-mono text-sm font-semibold text-neutral-900 hover:text-red-600 transition-colors tabular-nums"
                  >
                    {COMPANY_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4">
                <Mail className="mt-0.5 h-5 w-5 text-red-600 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-neutral-500">E-mail</p>
                  <a
                    href={`mailto:${COMPANY_CONFIG.email}`}
                    className="mt-0.5 inline-block text-sm font-semibold text-neutral-900 hover:text-red-600 transition-colors"
                  >
                    {COMPANY_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4">
                <MapPin className="mt-0.5 h-5 w-5 text-red-600 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-neutral-500">Unidade Fabril</p>
                  <p className="mt-0.5 text-sm text-neutral-800">{COMPANY_CONFIG.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4">
                <Clock className="mt-0.5 h-5 w-5 text-red-600 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-neutral-500">Horário de Atendimento</p>
                  <p className="mt-0.5 text-sm text-neutral-800">{COMPANY_CONFIG.serviceHours}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Coluna direita: Formulário funcional */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-lg border border-neutral-200 bg-white p-6 sm:p-8 shadow-sm"
          >
            {submittedData ? (
              <div role="status" className="py-4">
                <div className="flex items-center gap-3 text-neutral-900">
                  <CheckCircle2 className="h-8 w-8 text-red-600 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-xl font-bold">
                      Solicitação Registrada com Sucesso
                    </h3>
                    <p className="text-sm text-neutral-600">
                      Confira o resumo do seu pedido abaixo e finalize pelo WhatsApp se desejar
                      atendimento imediato.
                    </p>
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-1 gap-4 rounded-lg border border-neutral-200 bg-neutral-50 p-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-medium text-neutral-500">Solicitante</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-neutral-900">
                      {submittedData.fullName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-neutral-500">Empresa</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-neutral-900">
                      {submittedData.companyName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-neutral-500">Telefone / WhatsApp</dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-neutral-900 tabular-nums">
                      {submittedData.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-neutral-500">E-mail</dt>
                    <dd className="mt-0.5 text-sm font-semibold text-neutral-900">
                      {submittedData.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-neutral-500">Potência Desejada</dt>
                    <dd className="mt-0.5 font-mono text-sm font-bold text-red-600 tabular-nums">
                      {submittedData.power}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-neutral-500">
                      Tensão e Quantidade
                    </dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-neutral-900 tabular-nums">
                      {submittedData.voltage} · {submittedData.quantity}{' '}
                      {Number(submittedData.quantity) === 1 ? 'unidade' : 'unidades'}
                    </dd>
                  </div>
                  {submittedData.notes.trim() && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-neutral-500">
                        Informações Adicionais
                      </dt>
                      <dd className="mt-0.5 text-sm text-neutral-800">{submittedData.notes}</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildSubmittedWhatsAppUrl(submittedData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-md bg-red-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-red-700"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Enviar Resumo pelo WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-neutral-300 bg-white px-5 py-3 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-50"
                  >
                    Nova Solicitação
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Nome completo */}
                  <div>
                    <label
                      htmlFor="quote-fullName"
                      className="block text-sm font-semibold text-neutral-900"
                    >
                      Nome completo <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="Ex.: Carlos Eduardo Silva"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`mt-1.5 h-11 w-full rounded-md border px-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-1 ${
                        errors.fullName
                          ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                          : 'border-neutral-300 focus:border-red-600 focus:ring-red-600'
                      }`}
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Nome da empresa */}
                  <div>
                    <label
                      htmlFor="quote-companyName"
                      className="block text-sm font-semibold text-neutral-900"
                    >
                      Nome da empresa <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-companyName"
                      name="companyName"
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={(e) => handleFieldChange('companyName', e.target.value)}
                      placeholder="Ex.: Metalúrgica Paulista Ltda."
                      aria-invalid={Boolean(errors.companyName)}
                      className={`mt-1.5 h-11 w-full rounded-md border px-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-1 ${
                        errors.companyName
                          ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                          : 'border-neutral-300 focus:border-red-600 focus:ring-red-600'
                      }`}
                    />
                    {errors.companyName && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {errors.companyName}
                      </p>
                    )}
                  </div>

                  {/* Telefone/WhatsApp */}
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-sm font-semibold text-neutral-900"
                    >
                      Telefone / WhatsApp <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="(41) 99999-9999"
                      aria-invalid={Boolean(errors.phone)}
                      className={`mt-1.5 h-11 w-full rounded-md border px-3.5 font-mono text-sm text-neutral-900 placeholder:font-sans placeholder:text-neutral-400 focus:outline-none focus:ring-1 ${
                        errors.phone
                          ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                          : 'border-neutral-300 focus:border-red-600 focus:ring-red-600'
                      }`}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* E-mail */}
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-sm font-semibold text-neutral-900"
                    >
                      E-mail <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="contato@suaempresa.com.br"
                      aria-invalid={Boolean(errors.email)}
                      className={`mt-1.5 h-11 w-full rounded-md border px-3.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-1 ${
                        errors.email
                          ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                          : 'border-neutral-300 focus:border-red-600 focus:ring-red-600'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Potência e Quantidade */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Potência desejada */}
                  <div>
                    <label
                      htmlFor="quote-power"
                      className="block text-sm font-semibold text-neutral-900"
                    >
                      Potência desejada <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="quote-power"
                      name="power"
                      value={formData.power}
                      onChange={(e) => handleFieldChange('power', e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-md border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-900 focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
                    >
                      {TRANSFORMERS_CATALOG.map((item) => (
                        <option key={item.id} value={item.powerLabel}>
                          {item.powerLabel}
                        </option>
                      ))}
                      <option value="Outra potência / Sob consulta">
                        Outra potência / Sob consulta
                      </option>
                    </select>
                  </div>

                  {/* Quantidade */}
                  <div>
                    <label
                      htmlFor="quote-quantity"
                      className="block text-sm font-semibold text-neutral-900"
                    >
                      Quantidade <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-quantity"
                      name="quantity"
                      type="number"
                      min={1}
                      max={999}
                      required
                      value={formData.quantity}
                      onChange={(e) => handleFieldChange('quantity', e.target.value)}
                      aria-invalid={Boolean(errors.quantity)}
                      className={`mt-1.5 h-11 w-full rounded-md border px-3.5 font-mono text-sm text-neutral-900 focus:outline-none focus:ring-1 tabular-nums ${
                        errors.quantity
                          ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                          : 'border-neutral-300 focus:border-red-600 focus:ring-red-600'
                      }`}
                    />
                    {errors.quantity && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {errors.quantity}
                      </p>
                    )}
                  </div>
                </div>

                {/* Tensão desejada */}
                <div>
                  <span className="block text-sm font-semibold text-neutral-900">
                    Tensão desejada <span className="text-red-600">*</span>
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Tensão desejada"
                    className="mt-1.5 flex flex-wrap gap-2"
                  >
                    {(
                      ['220V', '380V', '440V', '480V', 'Conforme a sua necessidade'] as const
                    ).map((volt) => {
                      const isSelected = formData.voltage === volt;
                      return (
                        <button
                          key={volt}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => handleFieldChange('voltage', volt)}
                          className={`min-h-[42px] whitespace-nowrap rounded-md border px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                            volt !== 'Conforme a sua necessidade' ? 'font-mono' : ''
                          } ${
                            isSelected
                              ? 'border-red-600 bg-red-600 text-white'
                              : 'border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400'
                          }`}
                        >
                          {volt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Informações adicionais */}
                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-sm font-semibold text-neutral-900"
                  >
                    Informações adicionais
                  </label>
                  <textarea
                    id="quote-notes"
                    name="notes"
                    rows={4}
                    value={formData.notes}
                    onChange={(e) => handleFieldChange('notes', e.target.value)}
                    placeholder="Informe detalhes da aplicação, ambiente de instalação, frequência, grau de proteção ou tipo de ligação desejado."
                    className="mt-1.5 w-full rounded-md border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-red-600 focus:outline-none focus:ring-1 focus:ring-red-600"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-red-600 px-6 py-3 text-sm font-bold tracking-wide text-white transition-colors duration-150 hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ENVIAR SOLICITAÇÃO
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

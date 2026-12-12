/**
 * Configuração central da empresa, canais de atendimento e especificações configuráveis.
 * Edite os valores abaixo para atualizar dados institucionais e número de WhatsApp em todo o site.
 */

export interface ConfigurableSpec {
  id: string;
  parameter: string;
  value: string;
  status: 'confirmado' | 'configuravel';
  note: string;
}

export const COMPANY_CONFIG = {
  name: 'Trafo Tera',
  legalName: 'Trafo Tera Transformadores Industriais Ltda.',
  shortDescription:
    'Especializada na fabricação, comercialização e fornecimento de transformadores de baixa tensão de 5 kVA a 500 kVA para aplicações industriais, comerciais e prediais.',

  // Número de WhatsApp configurável (somente dígitos com código do país + DDD)
  whatsappNumber: '5541998183358',
  whatsappDisplay: '(41) 99818-3358',
  defaultWhatsappMessage:
    'Olá! Gostaria de solicitar um orçamento e atendimento técnico para transformadores de baixa tensão.',

  // Informações de contato configuráveis para o rodapé e página de contato
  phoneDisplay: '(41) 99818-3358',
  email: 'comercial@trafotera.ind.br',
  address: 'Distrito Industrial — Avenida das Indústrias, 1500 · São Paulo / SP',
  serviceHours: 'Segunda a Sexta, das 08h às 18h',
  copyrightYear: 2026,
} as const;

export const TECHNICAL_SPECS: ConfigurableSpec[] = [
  {
    id: 'categoria',
    parameter: 'Categoria do Equipamento',
    value: 'Transformadores de Baixa Tensão',
    status: 'confirmado',
    note: 'Fabricação própria e fornecimento sob medida',
  },
  {
    id: 'potencias',
    parameter: 'Faixa de Potência Nominal',
    value: '5 kVA até 500 kVA',
    status: 'confirmado',
    note: '16 potências padronizadas de linha industrial e comercial',
  },
  {
    id: 'tensoes',
    parameter: 'Tensões de Operação',
    value: '220V, 380V, 440V, 480V ou conforme a sua necessidade',
    status: 'confirmado',
    note: 'Atendimento a redes em 220V, 380V, 440V, 480V e tensões especiais',
  },
  {
    id: 'aplicacoes',
    parameter: 'Aplicações Principais',
    value: 'Industrial, sistema fotovoltaico, carregadores de bateria e painéis elétricos',
    status: 'confirmado',
    note: 'Máquinas, energia solar, recarga, painéis e distribuição elétrica',
  },
  {
    id: 'frequencia',
    parameter: 'Frequência de Operação',
    value: 'Configurável conforme projeto',
    status: 'configuravel',
    note: 'Definida na consulta técnica de acordo com a rede do cliente',
  },
  {
    id: 'fases',
    parameter: 'Número de Fases',
    value: 'Configurável sob especificação',
    status: 'configuravel',
    note: 'Consulte nossa engenharia para definição conforme carga instalada',
  },
  {
    id: 'ligacao',
    parameter: 'Tipo de Ligação',
    value: 'Configurável conforme projeto',
    status: 'configuravel',
    note: 'Configuração definida na especificação técnica do pedido',
  },
  {
    id: 'isolacao',
    parameter: 'Classe de Isolação',
    value: 'Configurável · Sob consulta técnica',
    status: 'configuravel',
    note: 'Dimensionada conforme ambiente de operação e regime térmico',
  },
  {
    id: 'protecao',
    parameter: 'Grau de Proteção (Invólucro)',
    value: 'Configurável · Sob consulta técnica',
    status: 'configuravel',
    note: 'Adequado ao local de instalação (abrigado ou área industrial)',
  },
];

export function buildWhatsAppUrl(customMessage?: string): string {
  const cleanNumber = COMPANY_CONFIG.whatsappNumber.replace(/\D/g, '');
  const text = encodeURIComponent(customMessage || COMPANY_CONFIG.defaultWhatsappMessage);
  return `https://wa.me/${cleanNumber}?text=${text}`;
}

export function buildTelUrl(): string {
  const cleanNumber = COMPANY_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `tel:+${cleanNumber}`;
}

export function buildProductWhatsAppUrl(
  productName: string,
  powerLabel: string,
  preferredVoltage?: string
): string {
  const voltageText =
    preferredVoltage && preferredVoltage !== 'todas'
      ? ` na tensão ${preferredVoltage}`
      : ' (220V, 380V, 440V, 480V ou conforme necessidade)';
  const message = `Olá! Tenho interesse no ${productName} com potência de ${powerLabel}${voltageText}. Gostaria de solicitar um orçamento.`;
  return buildWhatsAppUrl(message);
}

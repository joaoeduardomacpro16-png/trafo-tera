export type PowerCategory = 'compacto' | 'comercial' | 'industrial';
export type VoltageOption =
  | '220V'
  | '380V'
  | '440V'
  | '480V'
  | 'Conforme a sua necessidade';

export interface TransformerProduct {
  id: string;
  name: string;
  powerValue: number;
  powerLabel: string;
  category: PowerCategory;
  categoryLabel: string;
  voltages: VoltageOption[];
  description: string;
  image: string;
  applicationHint: string;
}

const COMPACT_IMG = '/assets/aistudio/transformador_trafotera_800x600_d2c875e9.png';
const MEDIUM_IMG = '/assets/aistudio/transformador_trafotera_800x600_d2c875e9.png';
const HEAVY_IMG = '/assets/aistudio/transformador_trafotera_800x600_d2c875e9.png';

export const TRANSFORMER_CATEGORIES: { id: 'todos' | PowerCategory; label: string; range: string }[] = [
  { id: 'todos', label: 'Todos os Modelos', range: '5 a 500 kVA' },
  { id: 'compacto', label: 'Linha Compacta', range: '5 a 30 kVA' },
  { id: 'comercial', label: 'Linha Comercial & Média', range: '45 a 112,5 kVA' },
  { id: 'industrial', label: 'Linha Industrial Pesada', range: '150 a 500 kVA' },
];

export const CATALOG_DESCRIPTION_TITLE = 'Autotransformadores Trifásicos de Baixa Perda';
export const CATALOG_DESCRIPTION_TEXT =
  'Fabricados com materiais de alta qualidade e núcleo magnético em aço silício de grão orientado (GO), nossos autotransformadores trifásicos são projetados para oferecer alta eficiência energética, baixas perdas magnéticas, excelente desempenho e confiabilidade. Uma solução robusta e eficiente para aplicações industriais e comerciais, garantindo qualidade e durabilidade.';

export const TRANSFORMERS_CATALOG: TransformerProduct[] = [
  {
    id: 'bt-5kva',
    name: 'Transformador de Baixa Tensão 5 kVA',
    powerValue: 5,
    powerLabel: '5 kVA',
    category: 'compacto',
    categoryLabel: 'Linha Compacta',
    voltages: ['220V', '380V', '440V', '480V'],
    description: CATALOG_DESCRIPTION_TEXT,
    image: COMPACT_IMG,
    applicationHint: 'Comércios e máquinas pontuais',
  },
  {
    id: 'bt-10kva',
    name: 'Transformador de Baixa Tensão 10 kVA',
    powerValue: 10,
    powerLabel: '10 kVA',
    category: 'compacto',
    categoryLabel: 'Linha Compacta',
    voltages: ['220V', '380V', '440V', '480V'],
    description: CATALOG_DESCRIPTION_TEXT,
    image: COMPACT_IMG,
    applicationHint: 'Instalações comerciais e oficinas',
  },
  {
    id: 'bt-15kva',
    name: 'Transformador de Baixa Tensão 15 kVA',
    powerValue: 15,
    powerLabel: '15 kVA',
    category: 'compacto',
    categoryLabel: 'Linha Compacta',
    voltages: ['220V', '380V', '440V', '480V'],
    description: CATALOG_DESCRIPTION_TEXT,
    image: COMPACT_IMG,
    applicationHint: 'Máquinas leves e comércios',
  },
  {
    id: 'bt-20kva',
    name: 'Transformador de Baixa Tensão 20 kVA',
    powerValue: 20,
    powerLabel: '20 kVA',
    category: 'compacto',
    categoryLabel: 'Linha Compacta',
    voltages: ['220V', '380V', '440V', '480V'],
    description: CATALOG_DESCRIPTION_TEXT,
    image: COMPACT_IMG,
    applicationHint: 'Equipamentos e quadros auxiliares',
  },
  {
    id: 'bt-30kva',
    name: 'Transformador de Baixa Tensão 30 kVA',
    powerValue: 30,
    powerLabel: '30 kVA',
    category: 'compacto',
    categoryLabel: 'Linha Compacta',
    voltages: ['220V', '380V', '440V', '480V'],
    description: CATALOG_DESCRIPTION_TEXT,
    image: COMPACT_IMG,
    applicationHint: 'Construção civil e pequenas indústrias',
  },
  {
    id: 'bt-45kva',
    name: 'Transformador de Baixa Tensão 45 kVA',
    powerValue: 45,
    powerLabel: '45 kVA',
    category: 'comercial',
    categoryLabel: 'Linha Comercial & Média',
    voltages: ['220V', '380V', '440V', '480V'],
    description: CATALOG_DESCRIPTION_TEXT,
    image: MEDIUM_IMG,
    applicationHint: 'Comércios e canteiros de obras',
  },
  {
    id: 'bt-50kva',
    name: 'Transformador de Baixa Tensão 50 kVA',
    powerValue: 50,
    powerLabel: '50 kVA',
    category: 'comercial',
    categoryLabel: 'Linha Comercial & Média',
    voltages: ['220V', '380V', '440V', '480V'],
    description: CATALOG_DESCRIPTION_TEXT,
    image: MEDIUM_IMG,
    applicationHint: 'Máquinas industriais e distribuição',
  },
  {
    id: 'bt-75kva',
    name: 'Transformador de Baixa Tensão 75 kVA',
    powerValue: 75,
    powerLabel: '75 kVA',
    category: 'comercial',
    categoryLabel: 'Linha Comercial & Média',
    voltages: ['220V', '380V', '440V', '480V'],
    description: CATALOG_DESCRIPTION_TEXT,
    image: MEDIUM_IMG,
    applicationHint: 'Instalações prediais e indústrias',
  },
  {
    id: 'bt-100kva',
    name: 'Transformador de Baixa Tensão 100 kVA',
    powerValue: 100,
    powerLabel: '100 kVA',
    category: 'comercial',
    categoryLabel: 'Linha Comercial & Média',
    voltages: ['220V', '380V', '440V', '480V'],
    description: CATALOG_DESCRIPTION_TEXT,
    image: MEDIUM_IMG,
    applicationHint: 'Sistemas de distribuição elétrica',
  },
  {
    id: 'bt-112-5kva',
    name: 'Transformador de Baixa Tensão 112,5 kVA',
    powerValue: 112.5,
    powerLabel: '112,5 kVA',
    category: 'comercial',
    categoryLabel: 'Linha Comercial & Média',
    voltages: ['220V', '380V', '440V', '480V'],
    description: CATALOG_DESCRIPTION_TEXT,
    image: MEDIUM_IMG,
    applicationHint: 'Redes prediais e fabris',
  },
  {
    id: 'bt-150kva',
    name: 'Transformador de Baixa Tensão 150 kVA',
    powerValue: 150,
    powerLabel: '150 kVA',
    category: 'industrial',
    categoryLabel: 'Linha Industrial Pesada',
    voltages: ['220V', '380V', '440V', '480V'],
    description: CATALOG_DESCRIPTION_TEXT,
    image: HEAVY_IMG,
    applicationHint: 'Plantas industriais e maquinário',
  },
  {
    id: 'bt-200kva',
    name: 'Transformador de Baixa Tensão 200 kVA',
    powerValue: 200,
    powerLabel: '200 kVA',
    category: 'industrial',
    categoryLabel: 'Linha Industrial Pesada',
    voltages: ['220V', '380V', '440V', '480V'],
    description: CATALOG_DESCRIPTION_TEXT,
    image: HEAVY_IMG,
    applicationHint: 'Indústrias e grandes obras',
  },
  {
    id: 'bt-225kva',
    name: 'Transformador de Baixa Tensão 225 kVA',
    powerValue: 225,
    powerLabel: '225 kVA',
    category: 'industrial',
    categoryLabel: 'Linha Industrial Pesada',
    voltages: ['220V', '380V', '440V', '480V'],
    description: CATALOG_DESCRIPTION_TEXT,
    image: HEAVY_IMG,
    applicationHint: 'Instalações prediais de grande porte',
  },
  {
    id: 'bt-300kva',
    name: 'Transformador de Baixa Tensão 300 kVA',
    powerValue: 300,
    powerLabel: '300 kVA',
    category: 'industrial',
    categoryLabel: 'Linha Industrial Pesada',
    voltages: ['220V', '380V', '440V', '480V'],
    description: CATALOG_DESCRIPTION_TEXT,
    image: HEAVY_IMG,
    applicationHint: 'Indústrias de grande porte',
  },
  {
    id: 'bt-400kva',
    name: 'Transformador de Baixa Tensão 400 kVA',
    powerValue: 400,
    powerLabel: '400 kVA',
    category: 'industrial',
    categoryLabel: 'Linha Industrial Pesada',
    voltages: ['220V', '380V', '440V', '480V'],
    description: CATALOG_DESCRIPTION_TEXT,
    image: HEAVY_IMG,
    applicationHint: 'Subestações de baixa tensão e fábricas',
  },
  {
    id: 'bt-500kva',
    name: 'Transformador de Baixa Tensão 500 kVA',
    powerValue: 500,
    powerLabel: '500 kVA',
    category: 'industrial',
    categoryLabel: 'Linha Industrial Pesada',
    voltages: ['220V', '380V', '440V', '480V'],
    description: CATALOG_DESCRIPTION_TEXT,
    image: HEAVY_IMG,
    applicationHint: 'Operações industriais de alta carga',
  },
];

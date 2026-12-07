export type CategorySlug =
  | 'vitaminas-suplementos'
  | 'creatina'
  | 'chas-naturais'
  | 'produtos-naturais'
  | 'temperos'
  | 'alimentacao-saudavel'

export interface Category {
  slug: CategorySlug
  title: string
  shortTitle: string
  subtitle: string
  image: string
  accent: string
  tag: string
}

export interface Product {
  id: string
  name: string
  description: string
  category: CategorySlug
  categoryLabel: string
  image: string
  isPopular?: boolean
  demoBadge: string
  highlights: string[]
}

export interface StoreLocation {
  id: string
  code: string
  name: string
  neighborhood: string
  addressLine: string
  cityState: string
  fullAddress: string
  mapsUrl: string
  image: string
  imageNote: string
  highlights: string[]
}

export interface InstagramPost {
  id: string
  image: string
  caption: string
  categoryTag: string
  aspect: 'square' | 'tall'
}

export const BRAND_INFO = {
  name: 'Empório + Saudável',
  handle: '@mais.saudavel_loja',
  instagramUrl: 'https://www.instagram.com/mais.saudavel_loja/',
  whatsappNumber: '5511988405044',
  whatsappDisplay: '(11) 98840-5044',
  demoNotice:
    'Itens demonstrativos para apresentação visual. Valores, marcas disponíveis em estoque e condições são confirmados diretamente via WhatsApp.',
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const CATEGORIES: Category[] = [
  {
    slug: 'vitaminas-suplementos',
    title: 'Vitaminas e suplementos',
    shortTitle: 'Vitaminas',
    subtitle: 'Fórmulas essenciais e suporte diário para energia, imunidade e bem-estar.',
    image: '/images/prod-vitaminas.jpg',
    accent: '#F26A1B',
    tag: 'Essenciais diários',
  },
  {
    slug: 'creatina',
    title: 'Creatina',
    shortTitle: 'Creatina',
    subtitle: 'Opções selecionadas para rotina de treinos, força e performance contínua.',
    image: '/images/prod-creatina.jpg',
    accent: '#1F6B3B',
    tag: 'Performance & Treino',
  },
  {
    slug: 'chas-naturais',
    title: 'Chás naturais',
    shortTitle: 'Chás naturais',
    subtitle: 'Ervas aromáticas, flores e infusões puras para rituais de equilíbrio.',
    image: '/images/prod-chas.jpg',
    accent: '#2A874D',
    tag: 'Infusões botânicas',
  },
  {
    slug: 'produtos-naturais',
    title: 'Produtos naturais',
    shortTitle: 'Naturais',
    subtitle: 'Sementes, oleaginosas, grãos e ingredientes integrais selecionados.',
    image: '/images/prod-naturais.jpg',
    accent: '#F6C85F',
    tag: 'Seleção em grãos',
  },
  {
    slug: 'temperos',
    title: 'Temperos',
    shortTitle: 'Temperos',
    subtitle: 'Especiarias puras, raízes e aromas intensos para uma cozinha mais viva.',
    image: '/images/prod-temperos.jpg',
    accent: '#F26A1B',
    tag: 'Aromas & Especiarias',
  },
  {
    slug: 'alimentacao-saudavel',
    title: 'Alimentação saudável',
    shortTitle: 'Alimentação',
    subtitle: 'Granolas artesanais, mixes funcionais e escolhas práticas para o dia a dia.',
    image: '/images/prod-alimentacao.jpg',
    accent: '#1F6B3B',
    tag: 'Dia a dia equilibrado',
  },
]

export const PRODUCTS: Product[] = [
  {
    id: 'creatina-pura-demo',
    name: 'Creatina Pura — Linha Performance',
    description:
      'Suplemento demonstrativo voltado para rotina de treinos e constância física. Consulte as opções disponíveis em nossas unidades.',
    category: 'creatina',
    categoryLabel: 'Creatina',
    image: '/images/prod-creatina.jpg',
    isPopular: true,
    demoBadge: 'Item demonstrativo',
    highlights: ['Disponível nas duas lojas', 'Consulte opções na Loja Móvel'],
  },
  {
    id: 'complexo-vitaminico-demo',
    name: 'Complexo Vitamínico em Cápsulas',
    description:
      'Apresentação demonstrativa de vitaminas e cápsulas gelatinosas para apoio à rotina saudável. Consulte nosso atendimento para indicações de estoque.',
    category: 'vitaminas-suplementos',
    categoryLabel: 'Vitaminas e suplementos',
    image: '/images/prod-vitaminas-2.jpg',
    isPopular: true,
    demoBadge: 'Item demonstrativo',
    highlights: ['Atendimento consultivo', 'Retirada ou consulta via WhatsApp'],
  },
  {
    id: 'infusao-botanica-demo',
    name: 'Blend de Chás Naturais & Ervas',
    description:
      'Seleção demonstrativa de ervas secas, flores de camomila e hortelã para infusões quentes ou geladas com aroma natural.',
    category: 'chas-naturais',
    categoryLabel: 'Chás naturais',
    image: '/images/prod-chas.jpg',
    isPopular: true,
    demoBadge: 'Item demonstrativo',
    highlights: ['Ervas selecionadas', 'Consulte variações em loja'],
  },
  {
    id: 'proteina-suplemento-demo',
    name: 'Suplemento Proteico — Linha Rotina',
    description:
      'Item demonstrativo da linha de suplementação alimentar para complementar metas diárias com praticidade.',
    category: 'vitaminas-suplementos',
    categoryLabel: 'Vitaminas e suplementos',
    image: '/images/extra-2.jpg',
    isPopular: false,
    demoBadge: 'Item demonstrativo',
    highlights: ['Consulte sabores em estoque', 'Pronta consulta pelo WhatsApp'],
  },
  {
    id: 'mix-oleaginosas-aveia-demo',
    name: 'Seleção de Oleaginosas & Grãos Naturais',
    description:
      'Composição demonstrativa de amêndoas, avelãs, flocos integrais e frutas secas para cafés da manhã e lanches naturais.',
    category: 'produtos-naturais',
    categoryLabel: 'Produtos naturais',
    image: '/images/prod-naturais.jpg',
    isPopular: true,
    demoBadge: 'Item demonstrativo',
    highlights: ['Curadoria natural', 'Disponibilidade sob consulta'],
  },
  {
    id: 'especiarias-selecionadas-demo',
    name: 'Trio de Temperos & Especiarias Naturais',
    description:
      'Apresentação demonstrativa de cúrcuma, páprica e especiarias selecionadas para realçar receitas com ingredientes naturais.',
    category: 'temperos',
    categoryLabel: 'Temperos',
    image: '/images/prod-temperos.jpg',
    isPopular: false,
    demoBadge: 'Item demonstrativo',
    highlights: ['Aromas intensos', 'Diversas opções nas unidades'],
  },
  {
    id: 'granola-crocante-demo',
    name: 'Granola Natural Crocante',
    description:
      'Sugestão demonstrativa para alimentação saudável no dia a dia, combinando cereais, sementes e castanhas.',
    category: 'alimentacao-saudavel',
    categoryLabel: 'Alimentação saudável',
    image: '/images/prod-alimentacao.jpg',
    isPopular: false,
    demoBadge: 'Item demonstrativo',
    highlights: ['Ideal para o café da manhã', 'Consulte opções na unidade'],
  },
  {
    id: 'superfoods-chia-sementes-demo',
    name: 'Mix Funcional de Sementes & Chia',
    description:
      'Composição demonstrativa com sementes de chia, frutas secas e oleaginosas para uma rotina prática e nutritiva.',
    category: 'alimentacao-saudavel',
    categoryLabel: 'Alimentação saudável',
    image: '/images/prod-bowl-chia.jpg',
    isPopular: true,
    demoBadge: 'Item demonstrativo',
    highlights: ['Combinações versáteis', 'Consulte disponibilidade atual'],
  },
  {
    id: 'capsulas-oleosas-demo',
    name: 'Suplemento em Cápsulas Softgel',
    description:
      'Item demonstrativo da nossa prateleira de suplementos e ácidos graxos em cápsulas de fácil consumo diário.',
    category: 'vitaminas-suplementos',
    categoryLabel: 'Vitaminas e suplementos',
    image: '/images/prod-vitaminas.jpg',
    isPopular: false,
    demoBadge: 'Item demonstrativo',
    highlights: ['Unidades Penha & Jd. Lisboa', 'Consulte opções disponíveis'],
  },
]

export const STORES: StoreLocation[] = [
  {
    id: 'penha',
    code: 'LOJA 01',
    name: 'Unidade Penha',
    neighborhood: 'Penha',
    addressLine: 'Avenida Amador Bueno da Veiga, 1142',
    cityState: 'Penha, São Paulo/SP',
    fullAddress: 'Avenida Amador Bueno da Veiga, 1142 — Penha, São Paulo/SP',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Avenida+Amador+Bueno+da+Veiga+1142+Penha+Sao+Paulo+SP',
    image: '/images/loja-penha.jpg',
    imageNote: 'Referência visual de ambiente — confira a localização exata no Google Maps',
    highlights: [
      'Linha completa de suplementos, vitaminas e creatina',
      'Seleção de chás naturais, temperos e produtos naturais',
      'Atendimento próximo e consultivo na Zona Leste',
    ],
  },
  {
    id: 'jardim-lisboa',
    code: 'LOJA 02',
    name: 'Unidade Jardim Lisboa',
    neighborhood: 'Jardim Lisboa',
    addressLine: 'Rua Dr. José do Amaral, 218',
    cityState: 'Jardim Lisboa, São Paulo/SP',
    fullAddress: 'Rua Dr. José do Amaral, 218 — Jardim Lisboa, São Paulo/SP',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rua+Dr.+Jose+do+Amaral+218+Jardim+Lisboa+Sao+Paulo+SP',
    image: '/images/loja-jardim-lisboa.jpg',
    imageNote: 'Referência visual de ambiente — confira a localização exata no Google Maps',
    highlights: [
      'Curadoria completa de alimentação saudável e bem-estar',
      'Vitaminas, chás, temperos e itens para o dia a dia',
      'Retirada ágil e consulta de estoque via WhatsApp',
    ],
  },
]

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    image: '/images/prod-chas.jpg',
    caption: 'Rituais de pausa com chás naturais, ervas selecionadas e infusões aromáticas.',
    categoryTag: 'Chás Naturais',
    aspect: 'square',
  },
  {
    id: 'ig-2',
    image: '/images/prod-creatina.jpg',
    caption: 'Constância nos treinos começa com escolhas confiáveis para sua rotina.',
    categoryTag: 'Creatina & Treino',
    aspect: 'tall',
  },
  {
    id: 'ig-3',
    image: '/images/prod-bowl-chia.jpg',
    caption: 'Ingredientes naturais, sementes e grãos para começar o dia com energia.',
    categoryTag: 'Alimentação Saudável',
    aspect: 'tall',
  },
  {
    id: 'ig-4',
    image: '/images/prod-temperos.jpg',
    caption: 'Cores e aromas de especiarias puras para transformar cada receita.',
    categoryTag: 'Temperos',
    aspect: 'square',
  },
  {
    id: 'ig-5',
    image: '/images/prod-vitaminas-2.jpg',
    caption: 'Vitaminas e suplementos selecionados para acompanhar o seu ritmo diário.',
    categoryTag: 'Vitaminas',
    aspect: 'square',
  },
  {
    id: 'ig-6',
    image: '/images/loja-movel.jpg',
    caption: 'Loja Móvel Empório + Saudável: praticidade e bem-estar mais perto de você.',
    categoryTag: 'Loja Móvel',
    aspect: 'square',
  },
]

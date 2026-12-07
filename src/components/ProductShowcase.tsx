import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Flame,
  Info,
  MessageCircle,
  PackageCheck,
  Search,
} from 'lucide-react'
import {
  BRAND_INFO,
  CATEGORIES,
  PRODUCTS,
  buildWhatsAppUrl,
  type CategorySlug,
  type Product,
} from '../data/catalog'
import { AvailabilityModal } from './AvailabilityModal'
import { RevealBlock, SectionEyebrow } from './MotionPrimitives'

interface ProductShowcaseProps {
  activeCategory: CategorySlug | 'all'
  onCategoryChange: (cat: CategorySlug | 'all') => void
  limit?: number
  showViewAllLink?: boolean
}

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  activeCategory,
  onCategoryChange,
  limit,
  showViewAllLink = false,
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [onlyPopular, setOnlyPopular] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    const list = PRODUCTS.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory
      const matchesPopular = !onlyPopular || item.isPopular
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
      return matchesCategory && matchesPopular && matchesSearch
    })
    return typeof limit === 'number' ? list.slice(0, limit) : list
  }, [activeCategory, onlyPopular, searchTerm, limit])

  return (
    <section id="vitrine" className="relative py-20 sm:py-24 bg-[#FCFBF8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-8">
          <div className="space-y-3 max-w-2xl">
            <SectionEyebrow>Vitrine + Saudável</SectionEyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0B2818] sm:text-4xl lg:text-5xl">
              Seleção premium para o seu{' '}
              <span className="font-[var(--font-display)] italic font-semibold text-[#1F6B3B]">
                bem-estar diário.
              </span>
            </h2>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B2818]/45" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar creatina, chás, vitaminas..."
              aria-label="Buscar produtos"
              className="w-full rounded-2xl border border-[#0B2818]/15 bg-[#F7F3EA]/70 py-3 pl-10 pr-4 text-sm text-[#0B2818] placeholder:text-[#0B2818]/45 focus:border-[#1F6B3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1F6B3B]/20 transition-all"
            />
          </div>
        </RevealBlock>

        {/* Transparent Demonstrative Notice */}
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#F6C85F]/50 bg-[#FDF3D7]/60 px-4 py-3 text-xs sm:text-sm text-[#0B2818]/85">
          <Info className="h-4 w-4 shrink-0 text-[#F26A1B] mt-0.5" />
          <p>
            <strong className="font-bold text-[#0B2818]">Catálogo demonstrativo:</strong>{' '}
            {BRAND_INFO.demoNotice}
          </p>
        </div>

        {/* Category Filter Tabs + Popular Toggle */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onCategoryChange('all')}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#0B2818] text-white shadow-md'
                  : 'bg-[#F7F3EA] text-[#0B2818]/80 hover:bg-[#EDE5D4]'
              }`}
            >
              Todos os itens
            </button>
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.slug
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => onCategoryChange(cat.slug)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1F6B3B] text-white shadow-md'
                      : 'bg-[#F7F3EA] text-[#0B2818]/80 hover:bg-[#EDE5D4]'
                  }`}
                >
                  {cat.shortTitle}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => setOnlyPopular((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
              onlyPopular
                ? 'border-[#F26A1B] bg-[#F26A1B]/12 text-[#F26A1B]'
                : 'border-[#0B2818]/15 bg-white text-[#0B2818]/75 hover:border-[#F26A1B]/40'
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
            Destaques populares
          </button>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#0B2818]/20 bg-[#F7F3EA]/50 py-14 px-6 text-center">
            <p className="text-base font-bold text-[#0B2818]">
              Nenhum item demonstrativo encontrado para este filtro.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all')
                setSearchTerm('')
                setOnlyPopular(false)
              }}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#0B2818] px-4 py-2.5 text-xs font-bold text-white cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.25) }}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 hover:-translate-y-1.5 ${
                  product.isPopular
                    ? 'border-[#F26A1B]/30 shadow-[0_18px_40px_-18px_rgba(242,106,27,0.22)] hover:shadow-[0_28px_55px_-18px_rgba(242,106,27,0.3)]'
                    : 'border-[#0B2818]/10 shadow-[0_14px_34px_-18px_rgba(11,40,24,0.14)] hover:shadow-[0_24px_48px_-16px_rgba(11,40,24,0.24)]'
                }`}
              >
                {/* Product Photography */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F3EA]">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#FCFBF8]/92 px-3 py-1 text-[11px] font-bold text-[#0B2818] backdrop-blur-sm">
                      {product.categoryLabel}
                    </span>

                    {product.isPopular && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F26A1B] px-3 py-1 text-[11px] font-bold text-white shadow-md">
                        <Flame className="h-3 w-3" />
                        Popular
                      </span>
                    )}
                  </div>

                  <span className="absolute bottom-3 left-3 rounded-lg bg-[#0B2818]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#F6C85F] backdrop-blur-sm">
                    {product.demoBadge}
                  </span>
                </div>

                {/* Product Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0B2818] group-hover:text-[#1F6B3B] transition-colors">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#0B2818]/72">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-6 space-y-2.5 pt-4 border-t border-[#0B2818]/8">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#1F6B3B]/25 bg-[#1F6B3B]/8 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#1F6B3B] hover:bg-[#1F6B3B] hover:text-white transition-all cursor-pointer"
                    >
                      <PackageCheck className="h-4 w-4" />
                      Consultar disponibilidade
                    </button>

                    <a
                      href={buildWhatsAppUrl(
                        `Olá! Gostaria de consultar e comprar "${product.name}" (${product.categoryLabel}) no Empório + Saudável.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F26A1B] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#DF580B] transition-all"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Comprar / Consultar pelo WhatsApp
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {showViewAllLink && (
          <div className="mt-12 flex justify-center">
            <Link
              to="/produtos"
              className="group inline-flex items-center gap-2.5 rounded-2xl bg-[#0B2818] px-7 py-4 text-sm font-bold text-white shadow-lg hover:bg-[#1F6B3B] transition-all"
            >
              Ver catálogo demonstrativo completo
              <ArrowRight className="h-4 w-4 text-[#F6C85F] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>

      <AvailabilityModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  )
}

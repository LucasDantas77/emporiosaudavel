import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { CATEGORIES, type CategorySlug } from '../data/catalog'
import { RevealBlock, SectionEyebrow } from './MotionPrimitives'

interface CategoriesSectionProps {
  onSelectCategory: (slug: CategorySlug) => void
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({
  onSelectCategory,
}) => {
  return (
    <section id="categorias" className="relative py-20 sm:py-24 bg-[#F7F3EA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
          <div className="space-y-3 max-w-2xl">
            <SectionEyebrow>Departamentos</SectionEyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0B2818] sm:text-4xl lg:text-5xl">
              Tudo para sua rotina{' '}
              <span className="font-[var(--font-display)] italic font-semibold text-[#1F6B3B]">
                em um só empório.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#0B2818]/75">
            Selecione uma categoria para explorar os itens demonstrativos disponíveis para
            consulta em nossas lojas e Loja Móvel.
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category, index) => (
            <motion.button
              key={category.slug}
              type="button"
              onClick={() => onSelectCategory(category.slug)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#0B2818]/10 bg-[#FCFBF8] text-left shadow-[0_12px_32px_-16px_rgba(11,40,24,0.18)] transition-shadow duration-300 hover:shadow-[0_24px_50px_-16px_rgba(11,40,24,0.3)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26A1B]"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#EDE5D4]">
                <img
                  src={category.image}
                  alt={category.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2818]/75 via-[#0B2818]/15 to-transparent opacity-80 transition-opacity group-hover:opacity-90" />

                <span className="absolute top-4 left-4 rounded-full bg-[#FCFBF8]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0B2818] backdrop-blur-sm">
                  {category.tag}
                </span>

                <span
                  aria-hidden="true"
                  className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F26A1B] text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-xl font-extrabold text-[#0B2818] group-hover:text-[#1F6B3B] transition-colors">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0B2818]/72">
                    {category.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F26A1B]">
                  <span>Ver produtos da categoria</span>
                  <span className="h-[2px] w-6 bg-[#F26A1B] transition-all duration-300 group-hover:w-10" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}

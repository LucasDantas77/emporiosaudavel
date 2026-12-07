import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductShowcase } from '../components/ProductShowcase'
import { CATEGORIES, type CategorySlug } from '../data/catalog'
import { SectionEyebrow } from '../components/MotionPrimitives'

export const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCat = searchParams.get('categoria')
  const isValidCat = CATEGORIES.some((c) => c.slug === initialCat)

  const [activeCategory, setActiveCategory] = useState<CategorySlug | 'all'>(
    isValidCat ? (initialCat as CategorySlug) : 'all'
  )

  useEffect(() => {
    if (activeCategory === 'all') {
      searchParams.delete('categoria')
      setSearchParams(searchParams, { replace: true })
    } else {
      setSearchParams({ categoria: activeCategory }, { replace: true })
    }
  }, [activeCategory, searchParams, setSearchParams])

  return (
    <main className="pt-28 sm:pt-32 bg-[#FCFBF8]">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-4">
        <div className="rounded-[2.2rem] bg-gradient-to-br from-[#0B2818] via-[#113B24] to-[#1F6B3B] p-8 sm:p-12 text-white shadow-xl">
          <SectionEyebrow dark>Catálogo Demonstrativo</SectionEyebrow>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight">
            Produtos para uma rotina{' '}
            <span className="font-[var(--font-display)] italic font-semibold text-[#F6C85F]">
              mais saudável.
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#CBEAD2]/85">
            Navegue por todas as categorias do Empório + Saudável, consulte disponibilidade nas
            unidades da Penha, Jardim Lisboa ou Loja Móvel e fale diretamente pelo WhatsApp.
          </p>
        </div>
      </section>

      <ProductShowcase
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
    </main>
  )
}

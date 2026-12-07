import React, { useState } from 'react'
import { HeroSection } from '../components/HeroSection'
import { CategoriesSection } from '../components/CategoriesSection'
import { InteractiveProductStage } from '../components/InteractiveProductStage'
import { ProductShowcase } from '../components/ProductShowcase'
import { AboutSection } from '../components/AboutSection'
import { MobileStoreSection } from '../components/MobileStoreSection'
import { StoresSection } from '../components/StoresSection'
import { InstagramSection } from '../components/InstagramSection'
import type { CategorySlug } from '../data/catalog'

export const HomePage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>('all')

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleSelectCategory = (slug: CategorySlug) => {
    setSelectedCategory(slug)
    scrollToElement('vitrine')
  }

  return (
    <main>
      <HeroSection
        onExploreClick={() => scrollToElement('vitrine')}
        onStoresClick={() => scrollToElement('lojas')}
      />
      <CategoriesSection onSelectCategory={handleSelectCategory} />
      <InteractiveProductStage />
      <ProductShowcase
        activeCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        limit={6}
        showViewAllLink
      />
      <AboutSection />
      <MobileStoreSection />
      <StoresSection />
      <InstagramSection />
    </main>
  )
}

import React from 'react'
import { StoresSection } from '../components/StoresSection'
import { MobileStoreSection } from '../components/MobileStoreSection'
import { SectionEyebrow } from '../components/MotionPrimitives'

export const StoresPage: React.FC = () => {
  return (
    <main className="pt-28 sm:pt-32 bg-[#FCFBF8]">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-4">
        <div className="rounded-[2.2rem] bg-gradient-to-br from-[#0B2818] to-[#1F6B3B] p-8 sm:p-12 text-white shadow-xl">
          <SectionEyebrow dark>Onde Estamos</SectionEyebrow>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight">
            Nossas Lojas &{' '}
            <span className="font-[var(--font-display)] italic font-semibold text-[#F6C85F]">
              Loja Móvel.
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#CBEAD2]/85">
            Visite nossas unidades físicas na Penha e no Jardim Lisboa em São Paulo/SP ou
            consulte onde a Loja Móvel está atendendo.
          </p>
        </div>
      </section>

      <StoresSection />
      <MobileStoreSection />
    </main>
  )
}

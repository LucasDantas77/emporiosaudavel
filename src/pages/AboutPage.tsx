import React from 'react'
import { AboutSection } from '../components/AboutSection'
import { MobileStoreSection } from '../components/MobileStoreSection'
import { InstagramSection } from '../components/InstagramSection'
import { SectionEyebrow } from '../components/MotionPrimitives'

export const AboutPage: React.FC = () => {
  return (
    <main className="pt-28 sm:pt-32 bg-[#F7F3EA]">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-6">
        <div className="rounded-[2.2rem] border border-[#0B2818]/10 bg-[#FCFBF8] p-8 sm:p-12 shadow-sm">
          <SectionEyebrow>Nossa Essência</SectionEyebrow>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B2818]">
            Empório + Saudável:{' '}
            <span className="font-[var(--font-display)] italic font-semibold text-[#1F6B3B]">
              propósito em cada escolha.
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#0B2818]/75">
            Unimos variedade, atendimento humano e presença física com duas lojas em São Paulo
            e nossa Loja Móvel para tornar o cuidado diário mais acessível.
          </p>
        </div>
      </section>

      <AboutSection showFullLink={false} />
      <MobileStoreSection />
      <InstagramSection />
    </main>
  )
}

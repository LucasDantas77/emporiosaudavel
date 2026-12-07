import React from 'react'
import { motion } from 'framer-motion'
import { Compass, MessageCircle, Sparkles, Truck } from 'lucide-react'
import { BRAND_INFO, buildWhatsAppUrl } from '../data/catalog'
import { BrandLogo } from './BrandLogo'
import { RevealBlock, SectionEyebrow } from './MotionPrimitives'

export const MobileStoreSection: React.FC = () => {
  const whatsappHref = buildWhatsAppUrl(
    'Olá! Gostaria de saber onde a Loja Móvel do Empório + Saudável está atendendo e consultar produtos.'
  )

  return (
    <section
      id="loja-movel"
      className="relative overflow-hidden bg-gradient-to-br from-[#081F13] via-[#0B2818] to-[#113B24] py-20 sm:py-28 text-white"
    >
      {/* Subtle glowing atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#F26A1B]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-[#2A874D]/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-6">
            <RevealBlock className="space-y-4">
              <SectionEyebrow dark>Atendimento Itinerante</SectionEyebrow>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl leading-tight">
                Loja Móvel{' '}
                <span className="font-[var(--font-display)] italic font-semibold text-[#F6C85F]">
                  Empório + Saudável
                </span>
              </h2>
              <p className="text-lg sm:text-xl font-medium text-[#FCFBF8]/92 leading-relaxed">
                “A qualidade e a praticidade do Empório + Saudável ainda mais perto de você.”
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#CBEAD2]/80">
                Nossa estrutura móvel leva suplementos, vitaminas, chás naturais, temperos e
                opções saudáveis com a mesma curadoria das nossas lojas físicas para facilitar
                a sua rotina onde você estiver.
              </p>
            </RevealBlock>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="rounded-2xl border border-white/12 bg-white/5 p-4">
                <Truck className="h-5 w-5 text-[#F26A1B]" />
                <p className="mt-2 text-sm font-bold text-white">Praticidade em movimento</p>
                <p className="mt-1 text-xs text-[#CBEAD2]/75">
                  Seleção enxuta e estratégica para compras rápidas.
                </p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-white/5 p-4">
                <Compass className="h-5 w-5 text-[#F6C85F]" />
                <p className="mt-2 text-sm font-bold text-white">Roteiro consultável</p>
                <p className="mt-1 text-xs text-[#CBEAD2]/75">
                  Confirme pontos de parada e estoque pelo WhatsApp.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-[#F26A1B] px-6 py-4 text-sm sm:text-base font-bold text-white shadow-[0_18px_36px_-12px_rgba(242,106,27,0.7)] hover:bg-[#DF580B] hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="h-5 w-5" />
                Falar com a Loja Móvel • {BRAND_INFO.whatsappDisplay}
              </a>
            </div>
          </div>

          {/* Right Visual Showcase Card */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-white/5 p-3 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.65)] backdrop-blur-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem]">
                <img
                  src="/images/loja-movel.jpg"
                  alt="Ilustração conceitual da Loja Móvel Empório + Saudável"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081F13]/90 via-[#081F13]/25 to-transparent" />

                {/* Branded Concept Overlay */}
                <div className="absolute top-4 left-4 rounded-full bg-[#0B2818]/85 border border-white/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F6C85F] backdrop-blur-md inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#F26A1B]" />
                  Conceito Loja Móvel
                </div>

                <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 rounded-2xl border border-white/15 bg-[#0B2818]/80 p-4 backdrop-blur-md">
                  <BrandLogo variant="dark" size="sm" />
                  <div className="text-left sm:text-right">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#F6C85F]">
                      Atendimento WhatsApp
                    </p>
                    <p className="text-sm font-extrabold text-white">
                      {BRAND_INFO.whatsappDisplay}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

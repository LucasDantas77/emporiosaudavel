import React from 'react'
import { motion } from 'framer-motion'
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
} from 'lucide-react'
import { BRAND_INFO, STORES, buildWhatsAppUrl } from '../data/catalog'
import { RevealBlock, SectionEyebrow } from './MotionPrimitives'

export const StoresSection: React.FC = () => {
  return (
    <section id="lojas" className="relative py-20 sm:py-28 bg-[#FCFBF8]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
          <div className="space-y-3 max-w-2xl">
            <SectionEyebrow>Nossas Lojas</SectionEyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0B2818] sm:text-4xl lg:text-5xl">
              Duas unidades em{' '}
              <span className="font-[var(--font-display)] italic font-semibold text-[#1F6B3B]">
                São Paulo
              </span>{' '}
              para receber você.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#0B2818]/75">
            Visite a unidade mais próxima da sua rotina ou consulte nossa equipe pelo
            WhatsApp para agilizar o seu atendimento.
          </p>
        </RevealBlock>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {STORES.map((store, idx) => (
            <motion.article
              key={store.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-[2rem] border border-[#0B2818]/10 bg-[#F7F3EA]/70 shadow-[0_20px_50px_-24px_rgba(11,40,24,0.22)] transition-all hover:shadow-[0_28px_65px_-20px_rgba(11,40,24,0.3)]"
            >
              {/* Architectural visual */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0B2818]">
                <img
                  src={store.image}
                  alt={`${store.code} — ${store.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081F13]/85 via-[#081F13]/20 to-transparent" />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="rounded-full bg-[#F26A1B] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow">
                    {store.code}
                  </span>
                  <span className="rounded-full bg-[#0B2818]/85 px-3.5 py-1 text-xs font-semibold text-[#F6C85F] backdrop-blur-sm">
                    {store.neighborhood}
                  </span>
                </div>

                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-white">
                  <div>
                    <h3 className="text-2xl font-extrabold">{store.name}</h3>
                    <p className="text-xs text-[#CBEAD2]/90">{store.imageNote}</p>
                  </div>
                </div>
              </div>

              {/* Details & Actions */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 bg-white">
                <div className="space-y-4">
                  <div className="flex items-start gap-3 rounded-2xl border border-[#1F6B3B]/15 bg-[#F7F3EA]/70 p-4">
                    <MapPin className="h-5 w-5 shrink-0 text-[#F26A1B] mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#1F6B3B]">
                        Endereço Completo
                      </p>
                      <p className="mt-1 text-sm sm:text-base font-bold text-[#0B2818]">
                        {store.fullAddress}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2.5 pt-1">
                    {store.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2.5 text-sm text-[#0B2818]/80"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2A874D] mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 border-t border-[#0B2818]/10">
                  <a
                    href={store.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B2818] px-4 py-3 text-xs sm:text-sm font-bold text-white hover:bg-[#1F6B3B] transition-colors"
                  >
                    <Navigation className="h-4 w-4 text-[#F6C85F]" />
                    Abrir no Google Maps
                    <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                  </a>

                  <a
                    href={buildWhatsAppUrl(
                      `Olá! Gostaria de informações sobre a ${store.code} (${store.fullAddress}) do Empório + Saudável.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#F26A1B]/30 bg-[#F26A1B]/10 px-4 py-3 text-xs sm:text-sm font-bold text-[#F26A1B] hover:bg-[#F26A1B] hover:text-white transition-all"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp {BRAND_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

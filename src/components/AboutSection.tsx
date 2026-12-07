import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  HeartHandshake,
  MapPin,
  Sparkles,
  Store,
  Truck,
} from 'lucide-react'
import { LeafAccent, RevealBlock, SectionEyebrow } from './MotionPrimitives'

const PILLARS = [
  {
    icon: Sparkles,
    title: 'Variedade de produtos',
    desc: 'Vitaminas, suplementos, creatina, chás naturais, temperos e alimentação saudável reunidos em um mix completo.',
  },
  {
    icon: Award,
    title: 'Conveniência no dia a dia',
    desc: 'Praticidade para encontrar o que você precisa com atendimento ágil, consulta rápida e retirada nas unidades.',
  },
  {
    icon: HeartHandshake,
    title: 'Atendimento próximo',
    desc: 'Equipe acolhedora pronta para orientar suas escolhas saudáveis de forma clara e personalizada.',
  },
  {
    icon: Store,
    title: 'Duas unidades físicas',
    desc: 'Presença em São Paulo nas regiões da Penha e Jardim Lisboa para receber você com conforto.',
  },
  {
    icon: Truck,
    title: 'Loja Móvel exclusiva',
    desc: 'Levamos a curadoria do Empório + Saudável ainda mais perto do seu bairro e da sua rotina.',
  },
]

export const AboutSection: React.FC<{ showFullLink?: boolean }> = ({
  showFullLink = true,
}) => {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-[#F7F3EA] py-20 sm:py-28"
    >
      <LeafAccent
        className="pointer-events-none absolute -top-10 -right-12 w-56 opacity-45"
        color="#1F6B3B"
        flip
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Visual Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[540px]">
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-[2.5rem] border border-white shadow-[0_28px_65px_-22px_rgba(11,40,24,0.3)]"
              >
                <img
                  src="/images/about-emporio.jpg"
                  alt="Seleção fresca de produtos naturais — Empório + Saudável"
                  loading="lazy"
                  className="aspect-[4/3.4] w-full object-cover"
                />
              </motion.div>

              {/* Secondary Overlapping Visual */}
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: 0.15 }}
                className="hidden sm:block absolute -bottom-8 -right-6 w-[230px] overflow-hidden rounded-3xl border-4 border-[#F7F3EA] bg-white shadow-2xl"
              >
                <img
                  src="/images/organic-aisle.jpg"
                  alt="Ambiente de empório natural organizado"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="bg-[#0B2818] px-3.5 py-2.5 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#F6C85F]">
                    Presença em São Paulo
                  </p>
                  <p className="text-xs font-semibold flex items-center gap-1 mt-0.5">
                    <MapPin className="h-3 w-3 text-[#F26A1B]" />
                    Penha • Jardim Lisboa • Móvel
                  </p>
                </div>
              </motion.div>

              {/* Floating Soft Yellow Emblem */}
              <div className="absolute -top-5 -left-4 sm:-left-6 rounded-2xl bg-[#0B2818] px-4 py-3 text-white shadow-xl border border-white/10">
                <p className="text-xs font-extrabold text-[#F6C85F]">Empório + Saudável</p>
                <p className="text-[11px] text-[#CBEAD2]">Cuidado natural no dia a dia</p>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <RevealBlock className="space-y-4">
              <SectionEyebrow>Sobre o Empório + Saudável</SectionEyebrow>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0B2818] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                Mais saúde, qualidade e conveniência para o seu{' '}
                <span className="font-[var(--font-display)] italic font-semibold text-[#1F6B3B]">
                  dia a dia.
                </span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#0B2818]/78">
                Acreditamos que cuidar da saúde não precisa ser distante ou complicado. O{' '}
                <strong className="font-bold text-[#0B2818]">Empório + Saudável</strong>{' '}
                nasceu para aproximar produtos naturais, suplementos, chás, temperos e
                alimentos funcionais de quem valoriza qualidade de vida — com acolhimento real
                em cada atendimento.
              </p>
            </RevealBlock>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {PILLARS.map((item, idx) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className={`rounded-2xl border border-[#0B2818]/10 bg-[#FCFBF8] p-4 shadow-sm hover:border-[#1F6B3B]/35 transition-colors ${
                      idx === 4 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1F6B3B]/10 text-[#1F6B3B]">
                        <Icon className="h-4 w-4 text-[#F26A1B]" />
                      </span>
                      <div>
                        <h3 className="text-sm font-extrabold text-[#0B2818]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#0B2818]/72">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {showFullLink && (
              <div className="pt-2">
                <Link
                  to="/sobre"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-[#0B2818] px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#1F6B3B] transition-colors"
                >
                  Conhecer nossa história e diferenciais
                  <ArrowRight className="h-4 w-4 text-[#F6C85F] transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

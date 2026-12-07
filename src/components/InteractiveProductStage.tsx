import React, { useEffect, useRef, useState } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Leaf, MessageCircle, Sparkles } from 'lucide-react'
import { SectionEyebrow } from './MotionPrimitives'
import { buildWhatsAppUrl } from '../data/catalog'

gsap.registerPlugin(ScrollTrigger)

interface ShowcaseSpotlight {
  id: string
  tabLabel: string
  title: string
  subtitle: string
  image: string
  accentColor: string
  pillars: { step: string; heading: string; text: string }[]
}

const SPOTLIGHTS: ShowcaseSpotlight[] = [
  {
    id: 'creatina',
    tabLabel: 'Creatina Pura',
    title: 'Energia limpa e constância em cada dose da sua rotina.',
    subtitle: 'Seleção demonstrativa voltada para força, recuperação e performance diária.',
    image: '/images/prod-creatina.jpg',
    accentColor: '#F26A1B',
    pillars: [
      {
        step: '01',
        heading: 'Foco em pureza e procedência',
        text: 'Trabalhamos com curadoria criteriosa de suplementos para quem busca regularidade nos treinos.',
      },
      {
        step: '02',
        heading: 'Orientação sem complicação',
        text: 'Nossa equipe ajuda você a encontrar a opção ideal para o seu momento pelo WhatsApp ou nas lojas.',
      },
      {
        step: '03',
        heading: 'Retire na hora ou consulte a Loja Móvel',
        text: 'Disponível para consulta rápida nas unidades da Penha, Jardim Lisboa e atendimento móvel.',
      },
    ],
  },
  {
    id: 'vitaminas',
    tabLabel: 'Vitaminas & Softgels',
    title: 'Equilíbrio nutricional que acompanha o seu ritmo.',
    subtitle: 'Apresentação demonstrativa de vitaminas e suplementos essenciais para o dia a dia.',
    image: '/images/prod-vitaminas-2.jpg',
    accentColor: '#F6C85F',
    pillars: [
      {
        step: '01',
        heading: 'Suporte para vitalidade diária',
        text: 'Opções pensadas para complementar hábitos saudáveis com praticidade e confiança.',
      },
      {
        step: '02',
        heading: 'Atendimento próximo e humano',
        text: 'Tire dúvidas sobre disponibilidade e apresentações disponíveis diretamente com nossa equipe.',
      },
      {
        step: '03',
        heading: 'Variedade reunida em um só lugar',
        text: 'Combine suas vitaminas com chás naturais, grãos e alimentos selecionados.',
      },
    ],
  },
  {
    id: 'chas',
    tabLabel: 'Chás Naturais',
    title: 'Aromas botânicos para pausar, respirar e cuidar de si.',
    subtitle: 'Infusões naturais, folhas e flores selecionadas para rituais de leveza.',
    image: '/images/prod-chas.jpg',
    accentColor: '#2A874D',
    pillars: [
      {
        step: '01',
        heading: 'Ingredientes naturais selecionados',
        text: 'Ervas aromáticas preservadas para entregar sabor autêntico e frescor em cada xícara.',
      },
      {
        step: '02',
        heading: 'Do ritual matinal ao descanso noturno',
        text: 'Combinações versáteis para acompanhar seu dia com bem-estar natural.',
      },
      {
        step: '03',
        heading: 'Consulte nosso mix completo',
        text: 'Descubra os chás e especiarias disponíveis nas unidades físicas e Loja Móvel.',
      },
    ],
  },
]

export const InteractiveProductStage: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const orbitRingRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReduced = useReducedMotion()

  const active = SPOTLIGHTS[activeIndex]

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Scroll-linked transformations: scale grows & settles, elements orbit
  const productScale = useTransform(scrollYProgress, [0.1, 0.45, 0.85], [0.8, 1.1, 0.96])
  const productRotate = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [-4, 0, 3])
  const badgeLeftY = useTransform(scrollYProgress, [0.1, 0.85], [40, -55])
  const badgeRightY = useTransform(scrollYProgress, [0.1, 0.85], [-45, 50])
  const textOpacity1 = useTransform(scrollYProgress, [0.14, 0.28], [0.35, 1])
  const textOpacity2 = useTransform(scrollYProgress, [0.28, 0.44], [0.35, 1])
  const textOpacity3 = useTransform(scrollYProgress, [0.42, 0.58], [0.35, 1])

  useEffect(() => {
    if (prefersReduced || !orbitRingRef.current || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.to(orbitRingRef.current, {
        rotation: 48,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReduced])

  const pillarOpacities = [textOpacity1, textOpacity2, textOpacity3]

  return (
    <section
      ref={sectionRef}
      id="experiencia-produto"
      className="relative bg-[#0B2818] py-20 sm:py-28 text-[#FCFBF8] overflow-hidden"
    >
      {/* Ambient studio radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(42,135,77,0.32),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(242,106,27,0.18),transparent_50%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Header + Interactive Switcher */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-14">
          <div className="space-y-4 max-w-2xl">
            <SectionEyebrow dark>Experiência em Destaque</SectionEyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Qualidade que você enxerga em cada{' '}
              <span className="font-[var(--font-display)] italic font-semibold text-[#F6C85F]">
                detalhe natural.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#CBEAD2]/85 leading-relaxed">
              Role pela página para sentir a escala e profundidade da nossa linha demonstrativa
              ou alterne abaixo o produto em destaque.
            </p>
          </div>

          {/* Interactive switcher */}
          <div
            role="tablist"
            aria-label="Selecionar produto em destaque"
            className="inline-flex flex-wrap gap-2 rounded-2xl border border-white/15 bg-white/5 p-1.5 backdrop-blur-md"
          >
            {SPOTLIGHTS.map((item, idx) => {
              const selected = idx === activeIndex
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#F26A1B] text-white shadow-lg'
                      : 'text-[#CBEAD2] hover:bg-white/10'
                  }`}
                >
                  {item.tabLabel}
                </button>
              )
            })}
          </div>
        </div>

        {/* Sticky / Interactive Launch Stage */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Centerpiece Scroll-Reactive Visual */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative flex h-[370px] w-full max-w-[460px] items-center justify-center sm:h-[460px]">
              {/* GSAP Scroll-rotated botanical orbit ring */}
              <div
                ref={orbitRingRef}
                aria-hidden="true"
                className="absolute h-[300px] w-[300px] sm:h-[390px] sm:w-[390px] rounded-full border border-dashed border-[#F6C85F]/30"
              >
                <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-[#F26A1B] shadow-[0_0_20px_#F26A1B]" />
                <span className="absolute bottom-6 -left-1 h-3 w-3 rounded-full bg-[#F6C85F]" />
              </div>

              {/* Floating satellite badge left */}
              <motion.div
                style={prefersReduced ? undefined : { y: badgeLeftY }}
                className="hidden sm:flex absolute left-0 top-14 z-30 items-center gap-2 rounded-2xl border border-white/15 bg-[#113B24]/90 px-3.5 py-2.5 shadow-xl backdrop-blur-md"
              >
                <Leaf className="h-4 w-4 text-[#F6C85F]" />
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-widest text-[#CBEAD2]/75">
                    Curadoria
                  </p>
                  <p className="text-xs font-bold text-white">Seleção Natural</p>
                </div>
              </motion.div>

              {/* Floating satellite badge right */}
              <motion.div
                style={prefersReduced ? undefined : { y: badgeRightY }}
                className="hidden sm:flex absolute right-0 bottom-14 z-30 items-center gap-2 rounded-2xl border border-white/15 bg-[#FCFBF8] px-3.5 py-2.5 text-[#0B2818] shadow-xl"
              >
                <Sparkles className="h-4 w-4 text-[#F26A1B]" />
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-widest text-[#1F6B3B] font-bold">
                    Demonstrativo
                  </p>
                  <p className="text-xs font-extrabold">Consulta no WhatsApp</p>
                </div>
              </motion.div>

              {/* Main Scroll-Scaled Product Container */}
              <motion.div
                key={active.id}
                style={
                  prefersReduced
                    ? undefined
                    : { scale: productScale, rotate: productRotate }
                }
                initial={{ opacity: 0.4, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-20 w-[250px] sm:w-[310px] rounded-[2rem] bg-gradient-to-b from-white/18 to-white/5 p-3 border border-white/20 shadow-[0_36px_90px_-15px_rgba(0,0,0,0.65)] backdrop-blur-xl"
              >
                <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-[#F7F3EA]">
                  <img
                    src={active.image}
                    alt={active.tabLabel}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B2818]/80 via-[#0B2818]/20 to-transparent p-4">
                    <span className="inline-block rounded-full bg-[#F26A1B] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      {active.tabLabel}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column — Progressive Story Pillars */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight text-white">
                {active.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#CBEAD2]/85">
                {active.subtitle}
              </p>
            </div>

            <div className="space-y-4">
              {active.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.step}
                  style={prefersReduced ? undefined : { opacity: pillarOpacities[idx] }}
                  className="group rounded-2xl border border-white/12 bg-white/5 p-5 transition-colors hover:bg-white/10 hover:border-[#F6C85F]/40"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F26A1B]/20 text-xs font-black text-[#F6C85F] border border-[#F26A1B]/30">
                      {pillar.step}
                    </span>
                    <div>
                      <h4 className="text-base font-bold text-white">{pillar.heading}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#CBEAD2]/80">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl(
                  `Olá! Gostaria de saber mais sobre ${active.tabLabel} disponíveis no Empório + Saudável.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#F26A1B] px-5 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-[#DF580B] hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="h-4 w-4" />
                Consultar {active.tabLabel} no WhatsApp
              </a>
              <span className="text-xs text-[#CBEAD2]/70">
                Atendimento direto: (11) 98840-5044
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

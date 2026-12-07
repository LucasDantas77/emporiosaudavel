import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowRight, ChevronDown, Leaf, MapPin, Sparkles } from 'lucide-react'
import { LeafAccent } from './MotionPrimitives'

interface HeroSectionProps {
  onExploreClick?: () => void
  onStoresClick?: () => void
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onStoresClick,
}) => {
  const containerRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const centerCardY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const floatLeftY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const floatRightY = useTransform(scrollYProgress, [0, 1], [0, -145])
  const floatBottomY = useTransform(scrollYProgress, [0, 1], [0, -55])

  // Subtle mouse-tracking depth parallax (desktop)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const smoothX = useSpring(rawX, { stiffness: 90, damping: 24, mass: 0.6 })
  const smoothY = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.6 })

  const depthFgX = useTransform(smoothX, [-0.5, 0.5], [-20, 20])
  const depthMidX = useTransform(smoothX, [-0.5, 0.5], [14, -14])
  const depthMidY = useTransform(smoothY, [-0.5, 0.5], [10, -10])
  const depthBgX = useTransform(smoothX, [-0.5, 0.5], [-8, 8])
  const depthBgY = useTransform(smoothY, [-0.5, 0.5], [-8, 8])

  useEffect(() => {
    if (prefersReduced) return
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!isFinePointer) return

    const handleMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window
      rawX.set(e.clientX / innerWidth - 0.5)
      rawY.set(e.clientY / innerHeight - 0.5)
    }
    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [prefersReduced, rawX, rawY])

  return (
    <section
      ref={containerRef}
      className="relative min-h-[96vh] overflow-hidden bg-gradient-to-br from-[#F7F3EA] via-[#F4EFE3] to-[#E6ECE1] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Multi-depth atmospheric organic shapes */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY, x: depthBgX }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="bg-grain absolute inset-0 opacity-60" />
        <div className="absolute -top-24 -right-24 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-[#1F6B3B]/18 via-[#2A874D]/10 to-transparent blur-3xl" />
        <div className="absolute top-1/3 -left-28 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#F26A1B]/14 via-[#F6C85F]/18 to-transparent blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-[340px] w-[340px] rounded-full bg-[#0B2818]/8 blur-3xl" />

        {/* Subtle botanical silhouettes */}
        <LeafAccent
          className="absolute top-20 left-[6%] w-28 sm:w-40 opacity-55 animate-float-slow"
          color="#1F6B3B"
        />
        <LeafAccent
          className="hidden md:block absolute bottom-12 left-[38%] w-32 opacity-40 animate-float-reverse"
          color="#2A874D"
          flip
        />
        <LeafAccent
          className="absolute top-24 right-[4%] w-32 sm:w-44 opacity-50 animate-float-slow"
          color="#0B2818"
          flip
        />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column — Editorial Typography & CTAs */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#1F6B3B]/20 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B2818] shadow-sm backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#F26A1B]" />
              <span>Produtos Naturais & Suplementação em São Paulo</span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-extrabold tracking-tight text-[#0B2818] sm:text-5xl xl:text-[3.75rem] xl:leading-[1.04]"
            >
              Sua melhor versão começa com{' '}
              <span className="font-[var(--font-display)] italic font-semibold text-[#1F6B3B] relative inline-block">
                escolhas mais saudáveis.
                <svg
                  viewBox="0 0 280 14"
                  fill="none"
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 w-full h-3"
                >
                  <path
                    d="M3 10C75 3 195 2 277 9"
                    stroke="#F26A1B"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl text-base leading-relaxed text-[#0B2818]/78 sm:text-lg"
            >
              No <strong className="font-bold text-[#0B2818]">Empório + Saudável</strong>,
              reunimos vitaminas, suplementos, creatina, chás naturais, temperos puros e
              alimentação saudável com curadoria dedicada, atendimento próximo e praticidade
              nas nossas unidades físicas e Loja Móvel.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              {onExploreClick ? (
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="group inline-flex items-center gap-2.5 rounded-2xl bg-[#F26A1B] px-6 py-4 text-sm sm:text-base font-bold text-white shadow-[0_18px_35px_-12px_rgba(242,106,27,0.75)] hover:bg-[#DF580B] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                >
                  Explore nossos produtos
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              ) : (
                <Link
                  to="/produtos"
                  className="group inline-flex items-center gap-2.5 rounded-2xl bg-[#F26A1B] px-6 py-4 text-sm sm:text-base font-bold text-white shadow-[0_18px_35px_-12px_rgba(242,106,27,0.75)] hover:bg-[#DF580B] hover:-translate-y-0.5 transition-all"
                >
                  Explore nossos produtos
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              )}

              {onStoresClick ? (
                <button
                  type="button"
                  onClick={onStoresClick}
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#0B2818]/20 bg-white/85 px-6 py-4 text-sm sm:text-base font-bold text-[#0B2818] shadow-sm hover:border-[#1F6B3B] hover:bg-[#0B2818] hover:text-white transition-all cursor-pointer"
                >
                  <MapPin className="h-4 w-4 text-[#F26A1B]" />
                  Conheça nossas lojas
                </button>
              ) : (
                <Link
                  to="/lojas"
                  className="inline-flex items-center gap-2 rounded-2xl border border-[#0B2818]/20 bg-white/85 px-6 py-4 text-sm sm:text-base font-bold text-[#0B2818] shadow-sm hover:border-[#1F6B3B] hover:bg-[#0B2818] hover:text-white transition-all"
                >
                  <MapPin className="h-4 w-4 text-[#F26A1B]" />
                  Conheça nossas lojas
                </Link>
              )}
            </motion.div>

            {/* Trust / Presence pill strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="grid grid-cols-3 gap-3 pt-4 border-t border-[#0B2818]/10 max-w-lg"
            >
              <div className="rounded-xl bg-white/60 px-3 py-2.5 border border-white">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1F6B3B]">
                  Loja 01
                </p>
                <p className="text-xs font-semibold text-[#0B2818]">Penha • SP</p>
              </div>
              <div className="rounded-xl bg-white/60 px-3 py-2.5 border border-white">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1F6B3B]">
                  Loja 02
                </p>
                <p className="text-xs font-semibold text-[#0B2818]">Jd. Lisboa • SP</p>
              </div>
              <div className="rounded-xl bg-[#0B2818] px-3 py-2.5 text-white">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#F6C85F]">
                  Exclusivo
                </p>
                <p className="text-xs font-semibold">Loja Móvel</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column — 3D Layered Floating Product Stage */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto h-[460px] sm:h-[540px] lg:h-[580px] max-w-[580px]">
              {/* Deep botanical halo backdrop */}
              <motion.div
                style={prefersReduced ? undefined : { x: depthBgX, y: depthBgY }}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-6 sm:inset-10 rounded-[3rem] bg-gradient-to-br from-[#0B2818] via-[#113B24] to-[#1F6B3B] shadow-[0_35px_80px_-22px_rgba(11,40,24,0.5)] overflow-hidden"
              >
                <div className="absolute -top-20 -right-16 h-72 w-72 rounded-full bg-[#F26A1B]/25 blur-3xl" />
                <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[#F6C85F]/20 blur-3xl" />
                {/* Concentric architectural ring */}
                <div className="absolute inset-8 rounded-[2.2rem] border border-white/10" />
                <div className="absolute top-6 left-7 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#CBEAD2]/85">
                  <Leaf className="h-3.5 w-3.5 text-[#F6C85F]" />
                  Curadoria + Saudável
                </div>
              </motion.div>

              {/* Centerpiece Floating Product — Creatina */}
              <motion.div
                style={
                  prefersReduced
                    ? undefined
                    : { y: centerCardY, x: depthMidX }
                }
                initial={prefersReduced ? false : { opacity: 0, scale: 0.82, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-1/2 top-1/2 z-20 w-[210px] sm:w-[255px] -translate-x-1/2 -translate-y-1/2"
              >
                <div className="animate-float-slow rounded-3xl bg-[#FCFBF8] p-3 shadow-[0_28px_60px_-15px_rgba(8,31,19,0.55)] ring-1 ring-white/80">
                  <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl bg-[#EDE5D4]">
                    <img
                      src="/images/prod-creatina.jpg"
                      alt="Creatina em destaque — Empório + Saudável"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-[#0B2818]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F6C85F] backdrop-blur-sm">
                      Performance
                    </span>
                  </div>
                  <div className="px-1.5 pt-2.5 pb-1 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-extrabold text-[#0B2818]">Creatina Pura</p>
                      <p className="text-[11px] text-[#0B2818]/60">Linha demonstrativa</p>
                    </div>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F26A1B] text-sm font-black text-white">
                      +
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Floating Foreground Top-Left — Chás Naturais */}
              <motion.div
                style={
                  prefersReduced
                    ? undefined
                    : { y: floatLeftY, x: depthFgX }
                }
                initial={prefersReduced ? false : { opacity: 0, scale: 0.78, x: -24 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 sm:left-2 top-8 sm:top-10 z-30 w-[142px] sm:w-[175px]"
              >
                <div className="animate-float-reverse rounded-2xl bg-white/95 p-2 shadow-[0_20px_44px_-12px_rgba(11,40,24,0.4)] backdrop-blur-md">
                  <div className="aspect-square overflow-hidden rounded-xl">
                    <img
                      src="/images/prod-chas.jpg"
                      alt="Chás naturais e ervas selecionadas"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-1.5 px-1 text-[11px] font-bold text-[#0B2818]">
                    Chás Naturais
                  </p>
                </div>
              </motion.div>

              {/* Floating Top-Right — Vitaminas & Softgels */}
              <motion.div
                style={
                  prefersReduced
                    ? undefined
                    : { y: floatRightY, x: depthFgX }
                }
                initial={prefersReduced ? false : { opacity: 0, scale: 0.78, x: 24 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-0 sm:right-1 top-4 sm:top-8 z-30 w-[138px] sm:w-[170px]"
              >
                <div className="animate-float-slow rounded-2xl bg-white/95 p-2 shadow-[0_20px_44px_-12px_rgba(11,40,24,0.4)] backdrop-blur-md">
                  <div className="aspect-[4/3.6] overflow-hidden rounded-xl bg-[#F7F3EA]">
                    <img
                      src="/images/prod-vitaminas-2.jpg"
                      alt="Vitaminas e suplementos em cápsulas"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-1.5 px-1 flex items-center justify-between">
                    <p className="text-[11px] font-bold text-[#0B2818]">Vitaminas</p>
                    <span className="h-2 w-2 rounded-full bg-[#F6C85F]" />
                  </div>
                </div>
              </motion.div>

              {/* Floating Bottom-Right — Alimentação Saudável */}
              <motion.div
                style={
                  prefersReduced
                    ? undefined
                    : { y: floatBottomY, x: depthMidX }
                }
                initial={prefersReduced ? false : { opacity: 0, scale: 0.78, y: 28 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-2 sm:right-4 bottom-3 sm:bottom-6 z-30 w-[150px] sm:w-[185px]"
              >
                <div className="animate-float-reverse rounded-2xl bg-[#0B2818]/95 p-2 text-white shadow-[0_20px_44px_-12px_rgba(11,40,24,0.48)] backdrop-blur-md border border-white/15">
                  <div className="aspect-[16/11] overflow-hidden rounded-xl">
                    <img
                      src="/images/prod-bowl-chia.jpg"
                      alt="Alimentação saudável com chia e castanhas"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-1.5 px-1 flex items-center justify-between">
                    <p className="text-[11px] font-bold text-[#FCFBF8]">Naturais & Grãos</p>
                    <span className="text-[10px] font-semibold text-[#F6C85F]">100%</span>
                  </div>
                </div>
              </motion.div>

              {/* Floating Bottom-Left — Temperos */}
              <motion.div
                style={
                  prefersReduced
                    ? undefined
                    : { y: depthMidY, x: depthMidX }
                }
                initial={prefersReduced ? false : { opacity: 0, scale: 0.78 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="hidden sm:block absolute left-3 bottom-6 z-10 w-[132px]"
              >
                <div className="rounded-2xl bg-white/90 p-2 shadow-xl backdrop-blur-md">
                  <div className="aspect-square overflow-hidden rounded-xl">
                    <img
                      src="/images/prod-temperos.jpg"
                      alt="Temperos e especiarias naturais"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-1.5 px-1 text-[11px] font-bold text-[#0B2818]">Temperos</p>
                </div>
              </motion.div>

              {/* Subtle floating particles */}
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-4 h-3 w-3 rounded-full bg-[#F6C85F] shadow-[0_0_16px_#F6C85F] animate-float-slow"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-24 right-1/3 h-2.5 w-2.5 rounded-full bg-[#F26A1B] shadow-[0_0_14px_#F26A1B] animate-float-reverse"
              />
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="mt-10 flex items-center justify-center"
        >
          <a
            href="#categorias"
            className="inline-flex items-center gap-2 rounded-full border border-[#0B2818]/12 bg-white/70 px-4 py-2 text-xs font-semibold text-[#0B2818]/75 hover:text-[#0B2818] hover:border-[#F26A1B]/50 transition-colors"
          >
            <span>Role para explorar categorias e destaques</span>
            <ChevronDown className="h-3.5 w-3.5 text-[#F26A1B] animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

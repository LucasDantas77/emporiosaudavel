import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { MapPin, Menu, MessageCircle, X } from 'lucide-react'
import { InstagramIcon } from './MotionPrimitives'
import { BrandLogo } from './BrandLogo'
import { BRAND_INFO, buildWhatsAppUrl } from '../data/catalog'

const NAV_LINKS = [
  { label: 'Início', to: '/' },
  { label: 'Produtos', to: '/produtos' },
  { label: 'Sobre & Loja Móvel', to: '/sobre' },
  { label: 'Nossas Lojas', to: '/lojas' },
  { label: 'Contato', to: '/contato' },
]

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const whatsappHref = buildWhatsAppUrl(
    'Olá! Vim pelo site do Empório + Saudável e gostaria de falar com o atendimento.'
  )

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-2.5 px-4 sm:px-6'
          : 'py-4 px-4 sm:px-8'
      }`}
    >
      <div
        className={`mx-auto max-w-7xl rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-surface border border-[#0B2818]/10 shadow-[0_14px_40px_-14px_rgba(11,40,24,0.16)] px-4 sm:px-6 py-2.5'
            : 'bg-[#FCFBF8]/65 backdrop-blur-md border border-white/60 px-4 sm:px-6 py-3'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            aria-label="Empório + Saudável — Página inicial"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26A1B] rounded-xl"
          >
            <BrandLogo size="sm" variant="light" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Navegação principal">
            {NAV_LINKS.map((item) => {
              const isActive = location.pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative px-3.5 py-2 text-sm font-semibold rounded-xl transition-colors ${
                    isActive
                      ? 'text-[#0B2818] bg-[#1F6B3B]/10'
                      : 'text-[#0B2818]/75 hover:text-[#0B2818] hover:bg-[#0B2818]/5'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute bottom-1 left-1/2 h-1 w-4 -translate-x-1/2 rounded-full bg-[#F26A1B]"
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @mais.saudavel_loja"
              className="inline-flex items-center justify-center h-10 w-10 rounded-xl border border-[#0B2818]/12 bg-white/80 text-[#0B2818] hover:border-[#F26A1B] hover:text-[#F26A1B] transition-colors"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>

            <Link
              to="/lojas"
              className="hidden xl:inline-flex items-center gap-1.5 rounded-xl border border-[#1F6B3B]/20 bg-[#1F6B3B]/8 px-3.5 py-2.5 text-xs font-semibold text-[#1F6B3B] hover:bg-[#1F6B3B]/15 transition-colors"
            >
              <MapPin className="h-3.5 w-3.5 text-[#F26A1B]" />
              2 Lojas + Móvel
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F26A1B] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(242,106,27,0.65)] hover:bg-[#DF580B] hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl border border-[#0B2818]/15 bg-white text-[#0B2818] hover:bg-[#F7F3EA] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden mx-auto mt-2 max-w-7xl rounded-2xl glass-surface border border-[#0B2818]/10 p-4 shadow-2xl"
          >
            <nav className="flex flex-col gap-1" aria-label="Menu mobile">
              {NAV_LINKS.map((item) => {
                const isActive = location.pathname === item.to
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#0B2818] text-white'
                        : 'text-[#0B2818] hover:bg-[#1F6B3B]/10'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-[#0B2818]/10 grid grid-cols-2 gap-2.5">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0B2818]/15 bg-white px-3 py-2.5 text-xs font-semibold text-[#0B2818]"
              >
                <InstagramIcon className="h-4 w-4 text-[#F26A1B]" />
                Instagram
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F26A1B] px-3 py-2.5 text-xs font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

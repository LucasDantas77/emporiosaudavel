import React from 'react'
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { BRAND_INFO, buildWhatsAppUrl } from '../data/catalog'

export const FloatingWhatsApp: React.FC = () => {
  const href = buildWhatsAppUrl(
    'Olá! Estou no site do Empório + Saudável e gostaria de tirar uma dúvida.'
  )

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Conversar no WhatsApp ${BRAND_INFO.whatsappDisplay}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.4 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#1F6B3B] px-4 py-3 text-white shadow-[0_14px_34px_-6px_rgba(11,40,24,0.6)] ring-2 ring-[#F6C85F]/50 hover:bg-[#0B2818] transition-colors"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F26A1B] opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F26A1B]" />
      </span>
      <MessageCircle className="h-5 w-5 text-[#F6C85F]" />
      <span className="hidden sm:inline text-xs font-bold tracking-wide">
        Atendimento WhatsApp
      </span>
    </motion.a>
  )
}

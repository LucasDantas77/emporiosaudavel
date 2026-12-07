import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, MapPin, MessageCircle, Truck, X } from 'lucide-react'
import {
  BRAND_INFO,
  STORES,
  buildWhatsAppUrl,
  type Product,
} from '../data/catalog'

interface AvailabilityModalProps {
  product: Product | null
  onClose: () => void
}

type ChannelOption = 'penha' | 'jardim-lisboa' | 'loja-movel'

export const AvailabilityModal: React.FC<AvailabilityModalProps> = ({
  product,
  onClose,
}) => {
  const [selectedChannel, setSelectedChannel] = useState<ChannelOption>('penha')

  if (!product) return null

  const channelLabel =
    selectedChannel === 'penha'
      ? 'Loja 01 — Penha (Av. Amador Bueno da Veiga, 1142)'
      : selectedChannel === 'jardim-lisboa'
        ? 'Loja 02 — Jardim Lisboa (Rua Dr. José do Amaral, 218)'
        : 'Loja Móvel — Empório + Saudável'

  const whatsappUrl = buildWhatsAppUrl(
    `Olá! Gostaria de consultar a disponibilidade do item demonstrativo "${product.name}" (${product.categoryLabel}) na ${channelLabel}.`
  )

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-product-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#081F13]/70 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 18 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl bg-[#FCFBF8] shadow-2xl border border-[#0B2818]/10"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0B2818] shadow hover:bg-[#F26A1B] hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-12">
            <div className="sm:col-span-5 relative bg-[#EDE5D4] min-h-[200px]">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 rounded-full bg-[#0B2818]/88 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F6C85F]">
                {product.demoBadge}
              </span>
            </div>

            <div className="sm:col-span-7 p-6 space-y-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#1F6B3B]">
                  {product.categoryLabel}
                </p>
                <h3
                  id="modal-product-title"
                  className="mt-1 text-xl font-extrabold text-[#0B2818]"
                >
                  {product.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#0B2818]/75">
                  {product.description}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B2818]">
                  Onde você deseja consultar estoque?
                </p>

                <div className="space-y-2">
                  {STORES.map((store) => {
                    const id = store.id as ChannelOption
                    const active = selectedChannel === id
                    return (
                      <button
                        key={store.id}
                        type="button"
                        onClick={() => setSelectedChannel(id)}
                        className={`w-full flex items-start gap-2.5 rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#1F6B3B] bg-[#1F6B3B]/8'
                            : 'border-[#0B2818]/12 bg-white hover:border-[#0B2818]/30'
                        }`}
                      >
                        <MapPin
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            active ? 'text-[#F26A1B]' : 'text-[#0B2818]/50'
                          }`}
                        />
                        <div className="flex-1">
                          <p className="text-xs font-bold text-[#0B2818]">
                            {store.code} • {store.neighborhood}
                          </p>
                          <p className="text-[11px] text-[#0B2818]/65">
                            {store.addressLine}
                          </p>
                        </div>
                        {active && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F6B3B]" />
                        )}
                      </button>
                    )
                  })}

                  <button
                    type="button"
                    onClick={() => setSelectedChannel('loja-movel')}
                    className={`w-full flex items-start gap-2.5 rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                      selectedChannel === 'loja-movel'
                        ? 'border-[#1F6B3B] bg-[#1F6B3B]/8'
                        : 'border-[#0B2818]/12 bg-white hover:border-[#0B2818]/30'
                    }`}
                  >
                    <Truck
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        selectedChannel === 'loja-movel'
                          ? 'text-[#F26A1B]'
                          : 'text-[#0B2818]/50'
                      }`}
                    />
                    <div className="flex-1">
                      <p className="text-xs font-bold text-[#0B2818]">
                        Loja Móvel — Empório + Saudável
                      </p>
                      <p className="text-[11px] text-[#0B2818]/65">
                        Consultar rota e disponibilidade no atendimento móvel
                      </p>
                    </div>
                    {selectedChannel === 'loja-movel' && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F6B3B]" />
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-xl bg-[#FDF3D7]/70 border border-[#F6C85F]/40 px-3 py-2 text-[11px] text-[#0B2818]/80">
                {BRAND_INFO.demoNotice}
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F26A1B] px-4 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-[#DF580B] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Consultar agora ({BRAND_INFO.whatsappDisplay})
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

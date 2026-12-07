import React, { useState } from 'react'
import { ExternalLink, MapPin, MessageCircle, Send } from 'lucide-react'
import { BRAND_INFO, STORES, buildWhatsAppUrl } from '../data/catalog'
import { InstagramIcon, SectionEyebrow } from '../components/MotionPrimitives'

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('')
  const [unit, setUnit] = useState('Loja 01 — Penha')
  const [topic, setTopic] = useState('Consulta de disponibilidade de produto')
  const [notes, setNotes] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cleanName = name.trim() || 'Visitante'
    const message = [
      `Olá, Empório + Saudável! Meu nome é ${cleanName}.`,
      `Unidade/Canal: ${unit}`,
      `Assunto: ${topic}`,
      notes.trim() ? `Detalhes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="pt-28 sm:pt-32 pb-24 bg-[#F7F3EA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl space-y-3">
          <SectionEyebrow>Atendimento Direto</SectionEyebrow>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B2818]">
            Fale com o{' '}
            <span className="font-[var(--font-display)] italic font-semibold text-[#F26A1B]">
              Empório + Saudável.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-[#0B2818]/75">
            Consulte disponibilidade de suplementos, vitaminas, chás, temperos ou localização da
            Loja Móvel diretamente pelo nosso WhatsApp oficial.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive WhatsApp Message Builder */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-[2rem] border border-[#0B2818]/10 bg-[#FCFBF8] p-6 sm:p-8 shadow-lg space-y-5"
          >
            <h2 className="text-xl font-extrabold text-[#0B2818]">
              Enviar mensagem via WhatsApp
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0B2818]/75 mb-1.5"
                >
                  Seu nome
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex.: Mariana"
                  className="w-full rounded-xl border border-[#0B2818]/15 bg-white px-4 py-3 text-sm text-[#0B2818] focus:border-[#1F6B3B] focus:outline-none focus:ring-2 focus:ring-[#1F6B3B]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-unit"
                  className="block text-xs font-bold uppercase tracking-wider text-[#0B2818]/75 mb-1.5"
                >
                  Unidade ou Canal
                </label>
                <select
                  id="contact-unit"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full rounded-xl border border-[#0B2818]/15 bg-white px-4 py-3 text-sm text-[#0B2818] focus:border-[#1F6B3B] focus:outline-none focus:ring-2 focus:ring-[#1F6B3B]/20"
                >
                  <option value="Loja 01 — Penha">Loja 01 — Penha</option>
                  <option value="Loja 02 — Jardim Lisboa">Loja 02 — Jardim Lisboa</option>
                  <option value="Loja Móvel">Loja Móvel</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="block text-xs font-bold uppercase tracking-wider text-[#0B2818]/75 mb-1.5"
              >
                Como podemos ajudar?
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-[#0B2818]/15 bg-white px-4 py-3 text-sm text-[#0B2818] focus:border-[#1F6B3B] focus:outline-none focus:ring-2 focus:ring-[#1F6B3B]/20"
              >
                <option value="Consulta de disponibilidade de produto">
                  Consulta de disponibilidade de produto
                </option>
                <option value="Dúvida sobre suplementos, vitaminas ou creatina">
                  Dúvida sobre suplementos, vitaminas ou creatina
                </option>
                <option value="Rota e atendimento da Loja Móvel">
                  Rota e atendimento da Loja Móvel
                </option>
                <option value="Outro assunto">Outro assunto</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-notes"
                className="block text-xs font-bold uppercase tracking-wider text-[#0B2818]/75 mb-1.5"
              >
                Mensagem (opcional)
              </label>
              <textarea
                id="contact-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Informe o produto ou dúvida que deseja consultar..."
                className="w-full rounded-xl border border-[#0B2818]/15 bg-white px-4 py-3 text-sm text-[#0B2818] focus:border-[#1F6B3B] focus:outline-none focus:ring-2 focus:ring-[#1F6B3B]/20"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F26A1B] px-6 py-4 text-sm font-bold text-white shadow-lg hover:bg-[#DF580B] transition-colors cursor-pointer"
            >
              <Send className="h-4 w-4" />
              Iniciar conversa no WhatsApp ({BRAND_INFO.whatsappDisplay})
            </button>
          </form>

          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-[2rem] bg-[#0B2818] p-7 text-white shadow-xl space-y-5">
              <h2 className="text-xl font-extrabold">Canais Oficiais</h2>

              <a
                href={buildWhatsAppUrl('Olá! Gostaria de falar com o Empório + Saudável.')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/8 p-4 hover:border-[#F26A1B] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 text-[#F26A1B]" />
                  <div>
                    <p className="text-xs text-[#CBEAD2]/75">WhatsApp & Loja Móvel</p>
                    <p className="text-sm font-extrabold">{BRAND_INFO.whatsappDisplay}</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#F6C85F]" />
              </a>

              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/8 p-4 hover:border-[#F26A1B] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <InstagramIcon className="h-5 w-5 text-[#F6C85F]" />
                  <div>
                    <p className="text-xs text-[#CBEAD2]/75">Instagram Oficial</p>
                    <p className="text-sm font-extrabold">{BRAND_INFO.handle}</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#F6C85F]" />
              </a>

              <div className="pt-2 space-y-3 border-t border-white/10">
                <p className="text-xs font-bold uppercase tracking-wider text-[#F6C85F]">
                  Nossas Unidades Físicas
                </p>
                {STORES.map((store) => (
                  <a
                    key={store.id}
                    href={store.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 rounded-xl bg-white/5 p-3 text-xs hover:bg-white/10 transition-colors"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-[#F26A1B] mt-0.5" />
                    <div>
                      <p className="font-bold text-white">{store.code}</p>
                      <p className="text-[#CBEAD2]/80">{store.fullAddress}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

import React from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, MapPin, MessageCircle } from 'lucide-react'
import { InstagramIcon } from './MotionPrimitives'
import { BRAND_INFO, STORES, buildWhatsAppUrl } from '../data/catalog'
import { BrandLogo } from './BrandLogo'

const CURRENT_YEAR = new Date().getFullYear()

export const Footer: React.FC = () => {
  const whatsappHref = buildWhatsAppUrl(
    'Olá! Vim pelo rodapé do site do Empório + Saudável e gostaria de atendimento.'
  )

  return (
    <footer className="bg-[#081F13] text-[#FCFBF8] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="dark" size="md" />
            <p className="max-w-sm text-sm leading-relaxed text-[#CBEAD2]/80">
              Loja especializada em produtos naturais, vitaminas, suplementos, creatina, chás
              naturais, temperos e alimentação saudável para transformar sua rotina com mais
              qualidade de vida.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#F26A1B] hover:bg-[#F26A1B] transition-all"
              >
                <InstagramIcon className="h-4 w-4" />
                {BRAND_INFO.handle}
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F26A1B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#DF580B] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#F6C85F]">
              Navegação Rápida
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBEAD2]/85">
              <li>
                <Link to="/" className="hover:text-[#F26A1B] transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/produtos" className="hover:text-[#F26A1B] transition-colors">
                  Catálogo de Produtos
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="hover:text-[#F26A1B] transition-colors">
                  Sobre & Loja Móvel
                </Link>
              </li>
              <li>
                <Link to="/lojas" className="hover:text-[#F26A1B] transition-colors">
                  Nossas Lojas
                </Link>
              </li>
              <li>
                <Link to="/contato" className="hover:text-[#F26A1B] transition-colors">
                  Atendimento e Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Store Addresses */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#F6C85F]">
              Unidades & Contato
            </h3>
            <div className="space-y-3">
              {STORES.map((store) => (
                <a
                  key={store.id}
                  href={store.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 hover:border-[#F26A1B]/50 transition-colors"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-[#F26A1B] mt-0.5" />
                  <div className="flex-1 text-xs">
                    <p className="font-bold text-white flex items-center gap-1.5">
                      {store.code} — {store.neighborhood}
                      <ExternalLink className="h-3 w-3 opacity-60 group-hover:opacity-100" />
                    </p>
                    <p className="mt-0.5 text-[#CBEAD2]/80">{store.fullAddress}</p>
                  </div>
                </a>
              ))}

              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#113B24]/60 px-4 py-3 text-xs">
                <span className="text-[#CBEAD2]/85">WhatsApp Oficial & Loja Móvel:</span>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-extrabold text-[#F6C85F] hover:underline"
                >
                  {BRAND_INFO.whatsappDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 pb-14 sm:pb-10 lg:pr-52 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#CBEAD2]/65">
          <p>© {CURRENT_YEAR} Empório + Saudável. Todos os direitos reservados.</p>
          <p>Produtos demonstrativos sujeitos à confirmação de disponibilidade em loja.</p>
        </div>
      </div>
    </footer>
  )
}

import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, X } from 'lucide-react'
import {
  BRAND_INFO,
  INSTAGRAM_POSTS,
  type InstagramPost,
} from '../data/catalog'
import { InstagramIcon, RevealBlock, SectionEyebrow } from './MotionPrimitives'

export const InstagramSection: React.FC = () => {
  const [activePost, setActivePost] = useState<InstagramPost | null>(null)

  return (
    <section id="instagram" className="relative py-20 sm:py-28 bg-[#F7F3EA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-12">
          <div className="space-y-3 max-w-2xl">
            <SectionEyebrow>Comunidade {BRAND_INFO.handle}</SectionEyebrow>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0B2818] sm:text-4xl lg:text-5xl">
              Novidades, rotina e inspiração no{' '}
              <span className="font-[var(--font-display)] italic font-semibold text-[#F26A1B]">
                nosso Instagram.
              </span>
            </h2>
          </div>

          <a
            href={BRAND_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 self-start md:self-auto rounded-2xl bg-gradient-to-r from-[#F26A1B] to-[#E55B0D] px-6 py-4 text-sm font-bold text-white shadow-[0_16px_32px_-12px_rgba(242,106,27,0.65)] hover:-translate-y-0.5 transition-all"
          >
            <InstagramIcon className="h-4 w-4" />
            Acompanhe nosso Instagram
            <ExternalLink className="h-3.5 w-3.5 opacity-80" />
          </a>
        </RevealBlock>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3">
          {INSTAGRAM_POSTS.map((post, idx) => (
            <motion.button
              key={post.id}
              type="button"
              onClick={() => setActivePost(post)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.48, delay: idx * 0.05 }}
              className="group relative aspect-square overflow-hidden rounded-3xl border border-white bg-[#EDE5D4] text-left shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26A1B]"
            >
              <img
                src={post.image}
                alt={post.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081F13]/85 via-[#081F13]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="absolute top-3 left-3 rounded-full bg-[#FCFBF8]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0B2818] backdrop-blur-sm">
                {post.categoryTag}
              </div>

              <div className="absolute inset-x-4 bottom-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-xs sm:text-sm font-semibold text-white line-clamp-2">
                  {post.caption}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#F6C85F]">
                  <InstagramIcon className="h-3 w-3" />
                  {BRAND_INFO.handle}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePost && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Visualização da publicação"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePost(null)}
              className="fixed inset-0 bg-[#081F13]/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl bg-[#FCFBF8] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Fechar visualização"
                className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0B2818] shadow hover:bg-[#F26A1B] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="aspect-square bg-[#EDE5D4]">
                <img
                  src={activePost.image}
                  alt={activePost.caption}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 space-y-4">
                <span className="inline-block rounded-full bg-[#1F6B3B]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1F6B3B]">
                  {activePost.categoryTag}
                </span>
                <p className="text-sm leading-relaxed text-[#0B2818]">
                  {activePost.caption}
                </p>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F26A1B] px-5 py-3 text-sm font-bold text-white hover:bg-[#DF580B] transition-colors"
                >
                  <InstagramIcon className="h-4 w-4" />
                  Abrir perfil {BRAND_INFO.handle}
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}

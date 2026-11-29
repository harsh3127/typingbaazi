import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { FaKeyboard, FaPlay, FaGlobe, FaLock, FaClock } from 'react-icons/fa'
import { FiArrowRight } from 'react-icons/fi'
import PracticeTabs from './PracticeTabs'

export const metadata = {
  title: 'Free Typing Practice — Bina Login ke | TypingBaazi',
  description:
    'Bina login ke unlimited typing practice. English aur Hindi, exam aur inline mode, 5–30 minute timing.',
}

type Passage = {
  id: number
  title: string
  language: string
  difficulty: string
  word_count: number
}

export default async function FreeTypingPracticePage() {
  const supabase = await createClient()
  const { data } = await supabase
    .from('free_passages')
    .select('id, title, language, difficulty, word_count')
    .eq('is_active', true)
    .order('sort_order', { ascending: true })

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const passages: Passage[] = data ?? []
  const english = passages.filter((p) => p.language === 'en')
  const hindi = passages.filter((p) => p.language === 'hi')

  return (
    <main className="bg-background min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border shadow-sm mb-5">
            <FaLock className="text-accent-500" size={11} />
            <span className="text-xs font-semibold text-text-muted">
              No login required
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-text-primary">
            Free Typing <span className="text-brand-600">Practice</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-muted max-w-xl mx-auto">
            Language chuno, timing chuno, mode chuno — aur practice shuru karo.
            Unlimited retries, koi limit nahi.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-text-muted">
            <span className="inline-flex items-center gap-1.5">
              <FaKeyboard className="text-brand-600" size={13} /> English & हिंदी
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FaClock className="text-brand-600" size={13} /> 5–30 min timing
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FaPlay className="text-brand-600" size={13} /> Unlimited retries
            </span>
          </div>
        </div>
      </section>

      {/* Sets */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
        <PracticeTabs english={english} hindi={hindi} />

        {/* Signup nudge — only for guests */}
        {!user && (
          <div className="rounded-2xl bg-surface border border-border p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-text-primary">
                Progress save karna chahate ho?
              </h3>
              <p className="mt-1 text-sm text-text-muted">
                Account banao — results, progress sab save hoga. Guest practice
                mein data browser mein hi rehta hai.
              </p>
            </div>
            <Link
              href="/signup"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 transition-colors"
            >
              Create Free Account <FiArrowRight size={14} />
            </Link>
          </div>
        )}
      </section>
    </main>
  )
}
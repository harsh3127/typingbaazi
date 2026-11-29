'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FaKeyboard, FaGlobe, FaClock } from 'react-icons/fa'
import { FiArrowRight } from 'react-icons/fi'

type Passage = {
  id: number
  title: string
  language: string
  difficulty: string
  word_count: number
}

const DIFFICULTY_STYLES: Record<string, string> = {
  easy: 'bg-emerald-50 text-emerald-600',
  medium: 'bg-amber-50 text-amber-600',
  hard: 'bg-rose-50 text-rose-600',
}

export default function PracticeTabs({
  english,
  hindi,
}: {
  english: Passage[]
  hindi: Passage[]
}) {
  const [tab, setTab] = useState<'en' | 'hi'>('en')
  const passages = tab === 'en' ? english : hindi
  const isHindi = tab === 'hi'

  return (
    <div>
      {/* Sliding Toggle */}
      <div className="flex justify-center mb-8">
        <div className="relative inline-flex p-1 rounded-xl bg-surface border border-border shadow-sm">
          {/* Sliding pill */}
          <span
            className="absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-lg bg-brand-600 shadow-md transition-transform duration-300 ease-out"
            style={{
              transform: tab === 'en' ? 'translateX(0)' : 'translateX(100%)',
            }}
          />
          <button
            onClick={() => setTab('en')}
            className={`relative z-10 px-8 py-2.5 text-sm font-semibold rounded-lg transition-colors ${
              tab === 'en' ? 'text-white' : 'text-text-muted hover:text-text-primary'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setTab('hi')}
            className={`relative z-10 px-8 py-2.5 text-sm font-semibold rounded-lg transition-colors font-devanagari ${
              tab === 'hi' ? 'text-white' : 'text-text-muted hover:text-text-primary'
            }`}
          >
            हिंदी
          </button>
        </div>
      </div>

      {/* Grid */}
      {passages.length === 0 ? (
        <div className="text-center py-16 text-text-muted text-sm">
          Abhi is language ke passages nahi hain. Jaldi aa rahe hain.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {passages.map((p) => (
            <Link
              key={p.id}
              href={`/free-typing-practice/${p.id}`}
              className="group relative bg-surface border border-border rounded-2xl p-6 hover:border-brand-600/50 hover:shadow-xl hover:shadow-brand-600/10 hover:-translate-y-0.5 transition-all duration-200"
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-600/15 to-brand-600/5 text-brand-600 flex items-center justify-center ring-1 ring-brand-600/10">
                  <FaKeyboard size={20} />
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span className="px-2.5 py-1 rounded-full bg-brand-50 text-brand-600 text-[11px] font-bold uppercase tracking-wide">
                    Free
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide ${
                      DIFFICULTY_STYLES[p.difficulty] ??
                      'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {p.difficulty}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h3
                className={`text-base font-bold text-text-primary group-hover:text-brand-600 transition-colors line-clamp-2 ${
                  isHindi ? 'font-devanagari' : ''
                }`}
              >
                {p.title}
              </h3>

              {/* Meta */}
              <div className="mt-3 flex items-center gap-3 text-xs font-medium text-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <FaGlobe size={11} />
                  {p.language === 'hi' ? 'Hindi' : 'English'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FaClock size={11} /> 5–30 min
                </span>
                <span>{p.word_count} words</span>
              </div>

              {/* Footer */}
              <div className="mt-5 pt-4 border-t border-border flex items-center justify-between">
                <span className="text-sm font-semibold text-text-primary group-hover:text-brand-600 transition-colors">
                  Start Practice
                </span>
                <span className="w-7 h-7 rounded-full bg-brand-600/10 text-brand-600 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <FiArrowRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
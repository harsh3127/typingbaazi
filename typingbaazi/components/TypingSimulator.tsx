'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { FaRedo, FaBolt } from 'react-icons/fa'
import { FiCheck } from 'react-icons/fi'

const SAMPLES = {
  en: {
    label: 'English',
    text: 'The quick brown fox jumps over the lazy dog. Practice makes a man perfect, and typing every day will improve your speed and accuracy. Government exams require consistent effort and focus.',
  },
  hi: {
    label: 'हिंदी',
    text: 'तेज़ और सटीक टाइपिंग आज के डिजिटल युग में एक महत्वपूर्ण कौशल है। प्रतिदिन अभ्यास करने से गति और शुद्धता दोनों में सुधार होता है। सरकारी परीक्षाओं के लिए यह और भी आवश्यक है।',
  },
} as const

type Lang = keyof typeof SAMPLES

export default function TypingSimulator() {
  const [lang, setLang] = useState<Lang>('en')
  const [typed, setTyped] = useState('')
  const [startTime, setStartTime] = useState<number | null>(null)
  const [finished, setFinished] = useState(false)
  const [liveElapsed, setLiveElapsed] = useState(0)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const target = SAMPLES[lang].text
  const isHindi = lang === 'hi'

  // Reset on language change
  useEffect(() => {
    setTyped('')
    setStartTime(null)
    setFinished(false)
    setLiveElapsed(0)
    inputRef.current?.focus()
  }, [lang])

  // Live timer
  useEffect(() => {
    if (!startTime || finished) return
    const id = setInterval(() => {
      setLiveElapsed((Date.now() - startTime) / 1000)
    }, 200)
    return () => clearInterval(id)
  }, [startTime, finished])

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value
    if (value.length > target.length) return

    if (startTime === null && value.length > 0) {
      setStartTime(Date.now())
    }
    setTyped(value)

    if (value.length === target.length) {
      setFinished(true)
    }
  }

  const correctChars = typed.split('').filter((c, i) => c === target[i]).length
  const totalTyped = typed.length
  const errors = totalTyped - correctChars
  const accuracy = totalTyped > 0 ? (correctChars / totalTyped) * 100 : 100
  const seconds = finished
    ? startTime
      ? (Date.now() - startTime) / 1000
      : 0
    : liveElapsed
  const wpm = seconds > 0 ? correctChars / 5 / (seconds / 60) : 0

  const reset = useCallback(() => {
    setTyped('')
    setStartTime(null)
    setFinished(false)
    setLiveElapsed(0)
    inputRef.current?.focus()
  }, [])

  const keyboardRows = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
  ]
  const activeKey =
    typed.length > 0 ? typed[typed.length - 1].toLowerCase() : ''

  return (
    <section className="relative bg-background border-t border-border overflow-hidden">
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Heading */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border shadow-sm mb-4">
            <FaBolt className="text-accent-500" size={12} />
            <span className="text-xs font-semibold text-text-muted">
              Live Typing Simulator
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-text-primary">
            Abhi try karo —{' '}
            <span className="text-brand-600">bina login ke</span>
          </h2>
          <p className="mt-3 text-text-muted max-w-lg mx-auto">
            Neeche apni language chuno aur type karna shuru karo. Live speed aur
            accuracy dekho.
          </p>
        </div>

        {/* Card */}
        <div className="bg-surface border border-border rounded-3xl shadow-xl shadow-slate-900/5 overflow-hidden">
          {/* Toolbar */}
          <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-border bg-background">
            <div className="flex items-center gap-1 p-1 rounded-xl bg-surface border border-border">
              {(Object.keys(SAMPLES) as Lang[]).map((key) => (
                <button
                  key={key}
                  onClick={() => setLang(key)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                    lang === key
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'text-text-muted hover:text-brand-600'
                  }`}
                >
                  {SAMPLES[key].label}
                </button>
              ))}
            </div>

            <button
              onClick={reset}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold text-text-primary bg-surface border border-border hover:border-brand-600 hover:text-brand-600 transition-colors"
            >
              <FaRedo size={13} /> Reset
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 divide-x divide-border border-b border-border bg-surface">
            <Stat label="Speed" value={`${Math.round(wpm)}`} unit="WPM" accent />
            <Stat label="Accuracy" value={`${Math.round(accuracy)}`} unit="%" />
            <Stat
              label="Errors"
              value={`${errors}`}
              unit=""
              danger={errors > 0}
            />
          </div>

          {/* Typing area */}
          <div className="relative p-4 sm:p-8 min-h-[180px]">
            <div
              className={`text-lg sm:text-xl leading-relaxed tracking-wide select-none ${
                isHindi ? 'font-devanagari' : 'font-mono'
              }`}
            >
              {target.split('').map((char, i) => {
                let cls = 'text-text-muted/60'
                if (i < typed.length) {
                  cls =
                    typed[i] === char
                      ? 'text-brand-600'
                      : 'text-red-500 bg-red-50 rounded-sm'
                } else if (i === typed.length) {
                  cls =
                    'text-text-primary border-b-2 border-accent-500 animate-pulse'
                }
                return (
                  <span key={i} className={cls}>
                    {char}
                  </span>
                )
              })}
            </div>

            <textarea
              ref={inputRef}
              value={typed}
              onChange={handleChange}
              onPaste={(e) => e.preventDefault()}
              onDrop={(e) => e.preventDefault()}
              className="absolute inset-0 w-full h-full opacity-0 cursor-text resize-none p-4 sm:p-8"
              autoFocus
              spellCheck={false}
              aria-label="Typing input"
            />

            {finished && (
              <div className="absolute inset-0 bg-surface/90 backdrop-blur-sm flex flex-col items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-brand-600/10 flex items-center justify-center mb-3">
                  <FiCheck className="text-brand-600" size={28} />
                </div>
                <h3 className="text-xl font-bold text-text-primary">
                  Shabaash! Test complete
                </h3>
                <p className="text-text-muted mt-1">
                  {Math.round(wpm)} WPM · {Math.round(accuracy)}% accuracy
                </p>
                <button
                  onClick={reset}
                  className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 transition-colors"
                >
                  <FaRedo size={13} /> Try Again
                </button>
              </div>
            )}
          </div>

          {/* Virtual keyboard */}
          {!isHindi && (
            <div className="px-4 sm:px-8 pb-6">
              <div className="flex flex-col items-center gap-1.5">
                {keyboardRows.map((row, ri) => (
                  <div key={ri} className="flex gap-1.5">
                    {row.map((key) => (
                      <div
                        key={key}
                        className={`w-7 h-8 sm:w-9 sm:h-10 rounded-md flex items-center justify-center text-xs sm:text-sm font-semibold uppercase transition-all ${
                          activeKey === key
                            ? 'bg-brand-600 text-white scale-110 shadow-md shadow-brand-600/30'
                            : 'bg-background border border-border text-text-muted'
                        }`}
                      >
                        {key}
                      </div>
                    ))}
                  </div>
                ))}
                <div
                  className={`w-40 sm:w-56 h-8 sm:h-9 rounded-md flex items-center justify-center text-xs font-semibold transition-all ${
                    activeKey === ' '
                      ? 'bg-brand-600 text-white'
                      : 'bg-background border border-border text-text-muted'
                  }`}
                >
                  space
                </div>
              </div>
            </div>
          )}

          {isHindi && (
            <div className="px-6 pb-6 text-center">
              <p className="text-xs text-text-muted">
                Hindi typing ke liye apna Devanagari keyboard layout ya input
                method use karo.
              </p>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-text-muted">
          Ye sirf demo hai. Real exam-style tests, results aur progress tracking
          ke liye{' '}
          <a
            href="/signup"
            className="text-brand-600 font-semibold hover:underline"
          >
            free account banao
          </a>
          .
        </p>
      </div>
    </section>
  )
}

function Stat({
  label,
  value,
  unit,
  accent,
  danger,
}: {
  label: string
  value: string
  unit: string
  accent?: boolean
  danger?: boolean
}) {
  return (
    <div className="py-4 px-3 text-center">
      <div className="text-xs font-medium text-text-muted uppercase tracking-wider">
        {label}
      </div>
      <div
        className={`mt-1 text-2xl sm:text-3xl font-extrabold tabular-nums ${
          danger
            ? 'text-red-500'
            : accent
            ? 'text-brand-600'
            : 'text-text-primary'
        }`}
      >
        {value}
        {unit && (
          <span className="text-sm font-semibold ml-1 opacity-70">{unit}</span>
        )}
      </div>
    </div>
  )
}
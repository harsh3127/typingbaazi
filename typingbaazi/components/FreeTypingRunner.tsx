'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { FaMinus, FaPlus } from 'react-icons/fa'
import { SCRIPT_MAPS, isCbiScript, SCRIPT_LABELS, type ScriptKey } from '@/lib/hindi-mappings'

type Mode = 'inline' | 'exam'

type Props = {
  passageId: number
  title: string
  passage: string
  langCode: string
  initialMode: Mode
  initialDuration: number
  initialScript: ScriptKey
}

export default function FreeTypingRunner({
  passageId, title, passage, langCode, initialMode, initialDuration, initialScript,
}: Props) {
  const router = useRouter()
  const supabase = createClient()
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const passageContainerRef = useRef<HTMLDivElement>(null)
  const activeCharRef = useRef<HTMLSpanElement>(null)

  const [mode] = useState<Mode>(initialMode)
  const [durationMin] = useState(initialDuration)
  const [script] = useState<ScriptKey>(initialScript)
  const [typed, setTyped] = useState('')
  const [startTime, setStartTime] = useState<number | null>(null)
  const [timeLeft, setTimeLeft] = useState(durationMin * 60)
  const [finished, setFinished] = useState(false)
  const [saving, setSaving] = useState(false)
  const [fontSize, setFontSize] = useState(18)

  const isHindi = langCode === 'hi'
  const durationSec = durationMin * 60
  const useHindiMapping = isHindi && script !== undefined
  const keyMap = SCRIPT_MAPS[script]
  const cbiMode = isCbiScript(script)

  // Countdown
  useEffect(() => {
    if (!startTime || finished) return
    const id = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000)
      const remaining = durationSec - elapsed
      setTimeLeft(remaining)
      if (remaining <= 0) { setFinished(true); clearInterval(id) }
    }, 200)
    return () => clearInterval(id)
  }, [startTime, finished, durationSec])

  // Auto-scroll
  useEffect(() => {
    if (mode === 'exam' && activeCharRef.current) {
      activeCharRef.current.scrollIntoView({ block: 'center', behavior: 'smooth' })
    }
  }, [typed.length, mode])

  // Hindi key handler
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (!useHindiMapping || finished) return

    if (e.key === 'Backspace') {
      e.preventDefault()
      setTyped(prev => prev.slice(0, -1))
      return
    }
    if (['Shift', 'Control', 'Alt', 'Meta', 'CapsLock', 'Tab', 'Escape'].includes(e.key)) return

    if (e.key === ' ') {
      e.preventDefault()
      const newVal = typed + ' '
      if (newVal.length > passage.length) return
      if (startTime === null && typed.length === 0) { setStartTime(Date.now()); setTimeLeft(durationSec) }
      setTyped(newVal)
      return
    }

    const mapped = keyMap[e.key]
    if (!mapped) { e.preventDefault(); return }

    e.preventDefault()
    const newVal = typed + mapped
    if (newVal.length > passage.length) return
    if (startTime === null && typed.length === 0) { setStartTime(Date.now()); setTimeLeft(durationSec) }
    setTyped(newVal)
  }

  // Normal handler
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value
    if (finished || value.length > passage.length) return
    if (startTime === null && value.length > 0) { setStartTime(Date.now()); setTimeLeft(durationSec) }
    setTyped(value)
  }

  // ✅ FIX: Unified handler jo dono modes me controlled field ka warning hataata hai
  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (useHindiMapping) {
      // Hindi mapping mode me actual input onKeyDown se hota hai — yahan sirf default behavior roko
      e.preventDefault()
      return
    }
    handleChange(e)
  }

  // Stats
  const correctChars = typed.split('').filter((c, i) => c === passage[i]).length
  const totalTyped = typed.length
  const errors = totalTyped - correctChars
  const accuracy = totalTyped > 0 ? (correctChars / totalTyped) * 100 : 100
  const elapsedSec = startTime ? Math.min((Date.now() - startTime) / 1000, durationSec) : 0
  const wpm = elapsedSec > 0 ? correctChars / 5 / (elapsedSec / 60) : 0

  // Save & redirect
  const saveResult = useCallback(async () => {
    setSaving(true)
    const payload = {
      free_passage_id: passageId, practice_set_id: null, language_id: null,
      wpm: Math.round(wpm * 100) / 100, accuracy: Math.round(accuracy * 100) / 100,
      total_chars: totalTyped, correct_chars: correctChars, incorrect_chars: errors,
      total_errors: errors, duration_sec: Math.round(elapsedSec), mode, is_guest: false,
    }
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) await supabase.from('typing_results').insert({ ...payload, user_id: user.id })
      else {
        const stored = JSON.parse(localStorage.getItem('typingbaazi_guest_results') || '[]')
        stored.push({ ...payload, is_guest: true, passage_id: passageId, title, language: langCode, timing: durationMin, created_at: new Date().toISOString() })
        localStorage.setItem('typingbaazi_guest_results', JSON.stringify(stored.slice(-50)))
      }
    } catch { /* silent */ } finally { setSaving(false) }
  }, [supabase, passageId, wpm, accuracy, totalTyped, correctChars, errors, elapsedSec, mode, title, langCode, durationMin])

  useEffect(() => { if (finished) saveResult() }, [finished, saveResult])

  useEffect(() => {
    if (finished && !saving && startTime) {
      const params = new URLSearchParams({
        wpm: String(Math.round(wpm)), accuracy: String(Math.round(accuracy)),
        errors: String(errors), correct: String(correctChars), total: String(totalTyped),
        duration: String(Math.round(elapsedSec)), mode, lang: langCode,
      })
      router.push(`/free-typing-practice/${passageId}/result?${params.toString()}`)
    }
  }, [finished, saving, startTime, wpm, accuracy, errors, correctChars, totalTyped, elapsedSec, mode, langCode, passageId, router])

  const minutes = Math.floor(Math.max(timeLeft, 0) / 60)
  const seconds = Math.max(timeLeft, 0) % 60

  // Render passage characters with LIVE color feedback
  const renderPassage = (showFeedback: boolean) => {
    return passage.split('').map((char, i) => {
      let cls = showFeedback ? 'text-slate-800' : 'text-slate-400'
      if (i < typed.length) {
        cls = typed[i] === char ? 'text-blue-600' : 'text-red-500 bg-red-50 rounded-sm'
      } else if (i === typed.length) {
        cls = showFeedback ? 'text-slate-900 border-b-2 border-blue-500' : 'text-slate-900 border-b-2 border-blue-500 animate-pulse'
      }
      return <span key={i} ref={i === typed.length ? activeCharRef : null} className={cls}>{char}</span>
    })
  }

  return (
    <div className="fixed inset-0 bg-white flex flex-col z-50">
      {/* Header with Stats + Font Size */}
      <header className="h-12 bg-slate-800 text-white flex items-center justify-between px-3 sm:px-4 shrink-0 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`font-semibold truncate max-w-[120px] sm:max-w-[180px] ${isHindi ? 'font-devanagari' : ''}`}>{title}</span>
          <span className="text-[9px] bg-slate-700 px-1.5 py-0.5 rounded shrink-0">{mode === 'exam' ? 'EXAM' : 'INLINE'}</span>
          {isHindi && <span className="text-[9px] bg-blue-600 px-1.5 py-0.5 rounded shrink-0">{SCRIPT_LABELS[script]?.split(' ')[0]}</span>}
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <div className="flex items-center gap-1 bg-slate-700 rounded px-1.5 py-0.5">
            <button onClick={() => setFontSize(f => Math.max(14, f - 2))} className="p-0.5 hover:text-blue-300"><FaMinus size={8} /></button>
            <span className="text-[10px] font-mono w-5 text-center">{fontSize}</span>
            <button onClick={() => setFontSize(f => Math.min(28, f + 2))} className="p-0.5 hover:text-blue-300"><FaPlus size={8} /></button>
          </div>

          <div className="text-center"><span className="text-[9px] text-slate-400 block leading-none">TIME</span><span className="font-bold tabular-nums">{String(minutes).padStart(2,'0')}:{String(seconds).padStart(2,'0')}</span></div>
          <div className="text-center"><span className="text-[9px] text-slate-400 block leading-none">WPM</span><span className="font-bold tabular-nums text-blue-300">{Math.round(wpm)}</span></div>
          <div className="text-center"><span className="text-[9px] text-slate-400 block leading-none">ACC</span><span className="font-bold tabular-nums">{Math.round(accuracy)}%</span></div>
          <div className="text-center"><span className="text-[9px] text-slate-400 block leading-none">ERR</span><span className="font-bold tabular-nums text-red-400">{errors}</span></div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden p-2 sm:p-4">
        {mode === 'inline' ? (
          <div className="relative h-full bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6 overflow-hidden">
            <div className={`leading-relaxed tracking-wide select-none ${isHindi ? 'font-devanagari' : 'font-mono'}`} style={{ fontSize: `${fontSize}px` }}>
              {renderPassage(true)}
            </div>
            <textarea
              ref={inputRef} value={typed}
              onChange={handleTextareaChange}
              onKeyDown={useHindiMapping ? handleKeyDown : undefined}
              onPaste={(e) => e.preventDefault()} onDrop={(e) => e.preventDefault()}
              className="absolute inset-0 w-full h-full opacity-0 cursor-text resize-none"
              autoFocus spellCheck={false} disabled={finished}
              readOnly={useHindiMapping}
            />
            {useHindiMapping && (
              <p className="absolute bottom-2 right-2 text-[10px] text-slate-400 bg-white/80 px-2 py-0.5 rounded">
                {SCRIPT_LABELS[script]}: English keys → Devanagari
              </p>
            )}
          </div>
        ) : (
          <div className="h-full flex flex-col gap-2">
            {/* Original Passage with LIVE COLOR FEEDBACK */}
            <div ref={passageContainerRef} className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6 overflow-y-auto scroll-smooth">
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Original Passage</p>
              <div className={`leading-relaxed select-none ${isHindi ? 'font-devanagari' : ''}`} style={{ fontSize: `${fontSize}px` }}>
                {renderPassage(true)}
              </div>
            </div>

            {/* Typing Area */}
            <textarea
              ref={inputRef} value={typed}
              onChange={handleTextareaChange}
              onKeyDown={useHindiMapping ? handleKeyDown : undefined}
              onPaste={(e) => e.preventDefault()} onDrop={(e) => e.preventDefault()}
              placeholder={isHindi ? 'Yahan type karo...' : 'Type here...'}
              className={`h-28 sm:h-36 p-4 bg-white border-2 border-slate-300 rounded-xl resize-none outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 transition-all leading-relaxed ${isHindi ? 'font-devanagari' : ''}`}
              style={{ fontSize: `${fontSize}px` }}
              autoFocus spellCheck={false} disabled={finished}
              readOnly={useHindiMapping}
            />
            {useHindiMapping && (
              <p className="text-[10px] text-slate-500 text-center">
                {SCRIPT_LABELS[script]}: English keys type Devanagari. {cbiMode && 'CBI: ि is typed AFTER consonant (e.g., df = कि).'}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="h-8 bg-slate-50 border-t border-slate-200 flex items-center justify-center text-[10px] text-slate-500 shrink-0">
        {saving ? 'Saving result...' : 'Auto-submit on timer end'}
      </div>
    </div>
  )
}
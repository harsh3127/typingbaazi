'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { FaClock, FaDesktop, FaUser, FaTimes, FaKeyboard } from 'react-icons/fa'
import { SCRIPT_LABELS, type ScriptKey } from '@/lib/hindi-mappings'

type Mode = 'inline' | 'exam'
const TIMINGS = [5, 10, 15, 20, 25, 30]

type Props = {
  passageId: number
  title: string
  passage: string
  langCode: string
}

export default function InstructionGate({ passageId, title, langCode }: Props) {
  const router = useRouter()
  const [mode, setMode] = useState<Mode>('exam')
  const [duration, setDuration] = useState(10)
  const [script, setScript] = useState<ScriptKey>('inscript')
  const [agreed, setAgreed] = useState(false)

  const isHindi = langCode === 'hi'

  const handleStart = () => {
    const params = new URLSearchParams({
      mode,
      time: String(duration),
      script: isHindi ? script : 'inscript',
    })
    router.push(`/free-typing-practice/${passageId}/run?${params.toString()}`)
  }

  return (
    <div className="fixed inset-0 bg-slate-100 flex flex-col z-50">
      <header className="h-14 bg-slate-800 text-white flex items-center justify-between px-4 sm:px-6 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <h1 className={`text-sm sm:text-base font-semibold truncate ${isHindi ? 'font-devanagari' : ''}`}>
            {title}
          </h1>
          <span className="text-[10px] bg-blue-600 px-2 py-0.5 rounded font-medium shrink-0">PRACTICE</span>
        </div>
        <button onClick={() => router.push('/free-typing-practice')} className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors shrink-0">
          <FaTimes size={12} /> Exit
        </button>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
            <div className="border-b border-slate-200 px-5 py-3">
              <h2 className="text-sm font-bold text-slate-800">General Instructions</h2>
            </div>

            <div className={`p-5 text-sm text-slate-700 space-y-4 leading-relaxed ${isHindi ? 'font-devanagari' : ''}`}>
              <p>1. Total duration of the examination is as selected below.</p>
              <p>2. The countdown timer at the top right corner will display the remaining time.</p>
              <p>3. Backspace is allowed. Other navigation keys are disabled.</p>
              <p>4. The passage will auto-scroll as you type in Exam Mode.</p>
              <p>5. Correct characters turn blue, incorrect turn red as you type.</p>
              <p>6. You can adjust the font size of the passage from the top header during typing.</p>

              {isHindi && (
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    <FaKeyboard className="inline mr-1" size={10} /> Select Hindi Script
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {(Object.keys(SCRIPT_LABELS) as ScriptKey[]).map((s) => (
                      <button key={s} onClick={() => setScript(s)}
                        className={`px-3 py-2 rounded-lg border text-xs font-semibold text-left transition-all ${
                          script === s ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                        }`}>
                        {SCRIPT_LABELS[s]}
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Type using English keyboard — it will output Devanagari Unicode.
                  </p>
                </div>
              )}

              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Select Mode</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button onClick={() => setMode('exam')}
                    className={`text-left p-3 rounded-lg border-2 transition-all ${mode === 'exam' ? 'border-blue-600 bg-blue-50' : 'border-slate-200 hover:border-slate-300'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <FaUser className={mode === 'exam' ? 'text-blue-600' : 'text-slate-400'} size={12} />
                      <span className="font-semibold text-xs text-slate-800">Exam Mode</span>
                    </div>
                    <p className="text-[11px] text-slate-500">Passage above, typing below. Auto-scroll + live color feedback.</p>
                  </button>
                  <button onClick={() => setMode('inline')}
                    className={`text-left p-3 rounded-lg border-2 transition-all ${mode === 'inline' ? 'border-blue-600 bg-blue-50' : 'border-slate-200 hover:border-slate-300'}`}>
                    <div className="flex items-center gap-2 mb-1">
                      <FaDesktop className={mode === 'inline' ? 'text-blue-600' : 'text-slate-400'} size={12} />
                      <span className="font-semibold text-xs text-slate-800">Inline Mode</span>
                    </div>
                    <p className="text-[11px] text-slate-500">Character-by-character feedback on same text.</p>
                  </button>
                </div>
              </div>

              <div className="pt-3">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  <FaClock className="inline mr-1" size={10} /> Duration
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {TIMINGS.map((t) => (
                    <button key={t} onClick={() => setDuration(t)}
                      className={`px-3 py-1.5 rounded-md border text-xs font-semibold transition-all ${
                        duration === t ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                      }`}>
                      {t}m
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-t border-slate-200 px-4 sm:px-6 py-3 shrink-0">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <label className="flex items-start gap-2 text-xs text-slate-600 cursor-pointer">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5" />
            <span>I have read and understood the instructions. I am ready to begin.</span>
          </label>
          <button onClick={handleStart} disabled={!agreed}
            className="w-full sm:w-auto px-8 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0">
            I'm Ready to Begin
          </button>
        </div>
      </div>
    </div>
  )
}
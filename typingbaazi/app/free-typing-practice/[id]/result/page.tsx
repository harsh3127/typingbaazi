// app/free-typing-practice/[id]/result/page.tsx
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { FaTrophy, FaRedo, FaHome, FaCheckCircle, FaTimesCircle } from 'react-icons/fa'
import { FiArrowRight } from 'react-icons/fi'

type Params = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ [key: string]: string | undefined }>
}

export default async function ResultPage({ params, searchParams }: Params) {
  const { id } = await params
  const sp = await searchParams
  const supabase = await createClient()

  const wpm = Number(sp.wpm ?? 0)
  const accuracy = Number(sp.accuracy ?? 0)
  const errors = Number(sp.errors ?? 0)
  const correct = Number(sp.correct ?? 0)
  const total = Number(sp.total ?? 0)
  const duration = Number(sp.duration ?? 0)
  const mode = sp.mode ?? 'inline'
  const lang = sp.lang ?? 'en'

  const { data: passage } = await supabase
    .from('free_passages')
    .select('title, language')
    .eq('id', id)
    .single()

  const minutes = Math.floor(duration / 60)
  const secs = duration % 60
  const isHindi = lang === 'hi'

  // Pass/Fail logic (5% error tolerance for practice)
  const errorRate = total > 0 ? (errors / total) * 100 : 0
  const isPass = errorRate <= 5

  return (
    <main className="bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        {/* Hero Result Card */}
        <div className={`bg-white rounded-2xl shadow-lg border-t-4 ${isPass ? 'border-green-500' : 'border-red-500'} p-6 sm:p-8 mb-6`}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Your Typing Speed
              </p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-5xl sm:text-6xl font-black text-slate-900">{wpm}</span>
                <span className="text-lg font-semibold text-slate-400">WPM</span>
              </div>
              <p className={`text-sm font-medium mt-1 ${isHindi ? 'font-devanagari' : ''}`}>
                {passage?.title ?? 'Practice Passage'}
              </p>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold ${
                isPass ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {isPass ? <FaCheckCircle /> : <FaTimesCircle />}
                {isPass ? 'PASS' : 'NEEDS IMPROVEMENT'}
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-400">Accuracy</p>
                <p className="text-2xl font-extrabold text-slate-800">{accuracy}%</p>
              </div>
            </div>
          </div>

          {/* Accuracy Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-xs text-slate-500 mb-1">
              <span>Accuracy</span>
              <span>{accuracy}%</span>
            </div>
            <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${isPass ? 'bg-green-500' : 'bg-red-500'}`}
                style={{ width: `${Math.min(accuracy, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
            <p className="text-[10px] font-semibold text-slate-400 uppercase">Gross Speed</p>
            <p className="text-xl font-bold text-slate-800">{wpm}</p>
            <p className="text-[10px] text-slate-400">WPM</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
            <p className="text-[10px] font-semibold text-slate-400 uppercase">Errors</p>
            <p className={`text-xl font-bold ${errors > 0 ? 'text-red-500' : 'text-green-500'}`}>
              {errors}
            </p>
            <p className="text-[10px] text-slate-400">total</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
            <p className="text-[10px] font-semibold text-slate-400 uppercase">Time</p>
            <p className="text-xl font-bold text-slate-800">{minutes}m {secs}s</p>
            <p className="text-[10px] text-slate-400">duration</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 text-center">
            <p className="text-[10px] font-semibold text-slate-400 uppercase">Mode</p>
            <p className="text-xl font-bold text-slate-800 capitalize">{mode}</p>
            <p className="text-[10px] text-slate-400">practice</p>
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 mb-6">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
            Detailed Breakdown
          </h2>
          <div className="space-y-2.5">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Total characters typed</span>
              <span className="font-semibold text-slate-800">{total}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Correct characters</span>
              <span className="font-semibold text-green-600">{correct}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Incorrect characters</span>
              <span className={`font-semibold ${errors > 0 ? 'text-red-500' : 'text-green-600'}`}>{errors}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Error rate</span>
              <span className={`font-semibold ${isPass ? 'text-green-600' : 'text-red-500'}`}>
                {errorRate.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href={`/free-typing-practice/${id}`}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors"
          >
            <FaRedo size={12} /> Try Again
          </Link>
          <Link
            href="/free-typing-practice"
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-slate-700 bg-white border border-slate-300 hover:border-slate-400 transition-colors"
          >
            <FaHome size={12} /> New Passage
          </Link>
          <Link
            href="/signup"
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors"
          >
            Save Progress <FiArrowRight size={12} />
          </Link>
        </div>
      </div>
    </main>
  )
}
import Link from 'next/link'
import { FaKeyboard, FaBolt, FaBullseye, FaTrophy } from 'react-icons/fa'
import { FiArrowRight, FiCheck } from 'react-icons/fi'
import TypingSimulator from '@/components/TypingSimulator'
import FAQ from '@/components/FAQ'

export default function Home() {
  return (
    <main>
      {/* ============ HERO SECTION ============ */}
      <section className="relative overflow-hidden bg-background">
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #E2E8F0 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
              <span className="text-xs font-semibold text-text-muted">
                India's #1 Typing Platform for Govt Exams
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-text-primary leading-[1.1]">
              Type Faster.{' '}
              <span className="text-brand-600">Score Higher.</span>
              <br />
              <span className="relative inline-block">
                Crack Your Exam.
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="10"
                  viewBox="0 0 200 10"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 7C50 3 150 3 198 7"
                    stroke="#F59E0B"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-text-muted max-w-xl mx-auto leading-relaxed">
              SSC, Railway aur other government exams ke liye typing seekho aur
              practice karo. Real exam jaisa interface, detailed analysis, aur
              step-by-step lessons — sab kuch ek jagah.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/start-typing"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-brand-600 rounded-xl shadow-lg shadow-brand-600/25 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/30 transition-all"
              >
                Start Typing
                <FiArrowRight className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/learn-typing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-text-primary bg-surface border-2 border-border rounded-xl hover:border-brand-600 hover:text-brand-600 transition-all"
              >
                Learn Typing
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-text-muted">
              {[
                'No credit card required',
                'First lesson free',
                'Hindi & English',
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <FiCheck className="text-brand-600" size={14} />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { value: '50K+', label: 'Active Learners' },
              { value: '1M+', label: 'Tests Attempted' },
              { value: '40 WPM', label: 'Avg. Speed Gain' },
              { value: '100+', label: 'Practice Sets' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center p-5 bg-surface border border-border rounded-2xl shadow-sm"
              >
                <div className="text-2xl lg:text-3xl font-extrabold text-brand-600">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs sm:text-sm font-medium text-text-muted">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TYPING SIMULATOR ============ */}
      <TypingSimulator />

      {/* ============ FEATURES ============ */}
      <section className="bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">
              Sab kuch jo tumhe typing master banne ke liye chahiye
            </h2>
            <p className="mt-3 text-text-muted">
              Beginners se lekar exam-ready aspirants tak — har level ke liye.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: FaKeyboard,
                title: 'Learn from Scratch',
                desc: 'Finger placement, keys, words, sentences — step-by-step Hindi aur English mein.',
                href: '/learn-typing',
                color: 'brand' as const,
              },
              {
                icon: FaBullseye,
                title: 'Exam-Specific Practice',
                desc: 'SSC, Railway, aur other exams ke real pattern par based practice sets.',
                href: '/exam-practice',
                color: 'accent' as const,
              },
              {
                icon: FaTrophy,
                title: 'Detailed Result Analysis',
                desc: 'Speed, accuracy, mistakes — har test ke baad complete breakdown.',
                href: '/typing-test',
                color: 'brand' as const,
              },
            ].map(({ icon: Icon, title, desc, href, color }) => (
              <Link
                key={title}
                href={href}
                className="group p-6 bg-background border border-border rounded-2xl hover:border-brand-600/40 hover:shadow-lg hover:shadow-brand-600/5 transition-all"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                    color === 'brand'
                      ? 'bg-brand-600/10 text-brand-600'
                      : 'bg-accent-500/10 text-accent-500'
                  }`}
                >
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-bold text-text-primary group-hover:text-brand-600 transition-colors">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-text-muted leading-relaxed">
                  {desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
<FAQ />
      {/* ============ BOTTOM CTA ============ */}
      <section className="bg-background border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="relative overflow-hidden rounded-3xl bg-text-primary px-6 py-12 lg:px-16 lg:py-16 text-center">
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-600/30 rounded-full blur-3xl" />

            <div className="relative">
              <FaBolt className="text-accent-500 mx-auto mb-4" size={32} />
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                Aaj hi apni typing journey shuru karo
              </h2>
              <p className="mt-3 text-slate-300 max-w-xl mx-auto">
                Free lessons, unlimited practice, aur real exam interface — bina
                kisi payment ke shuru karo.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/signup"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-text-primary bg-accent-500 rounded-xl hover:bg-accent-500/90 transition-all"
                >
                  Create Free Account
                  <FiArrowRight className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="/typing-test"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-base font-semibold text-white border-2 border-white/20 rounded-xl hover:border-white/40 hover:bg-white/5 transition-all"
                >
                  Try Free Typing Test
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
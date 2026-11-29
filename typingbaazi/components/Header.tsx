'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { FaKeyboard } from 'react-icons/fa'
import { FiMenu, FiX, FiUser, FiChevronDown } from 'react-icons/fi'
import { MdLogout } from 'react-icons/md'
import type { User } from '@supabase/supabase-js'

const navLinks = [
  { href: '/learn-typing', label: 'Learn Typing' },
  { href: '/exam-practice', label: 'Exam Practice' },
  { href: '/typing-test', label: 'Typing Test' },
]

export default function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()
  const [user, setUser] = useState<User | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user))

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setProfileOpen(false)
    router.push('/')
    router.refresh()
  }

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <span className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center shadow-sm group-hover:bg-brand-700 transition-colors">
              <FaKeyboard className="text-white" size={18} />
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              <span className="text-brand-600">Typing</span>
              <span className="text-accent-500">Baazi</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-background p-1 rounded-xl border border-border">
            {navLinks.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    active
                      ? 'bg-surface text-brand-600 shadow-sm'
                      : 'text-text-muted hover:text-brand-600'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Right side: auth */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen((v) => !v)}
                  className="flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-full border border-border hover:border-brand-600/40 hover:bg-background transition-colors"
                >
                  <span className="w-8 h-8 rounded-full bg-brand-600 text-white flex items-center justify-center text-sm font-bold ring-2 ring-accent-500/30">
                    {(user.user_metadata?.full_name || user.email || 'U')
                      .charAt(0)
                      .toUpperCase()}
                  </span>
                  <span className="max-w-[120px] truncate text-sm font-semibold text-text-primary">
                    {user.user_metadata?.full_name || user.email?.split('@')[0]}
                  </span>
                  <FiChevronDown
                    size={16}
                    className={`text-text-muted transition-transform ${profileOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-surface border border-border rounded-xl shadow-xl shadow-slate-900/5 overflow-hidden">
                    <div className="px-4 py-3 border-b border-border bg-background">
                      <p className="text-xs font-medium text-text-muted">Signed in as</p>
                      <p className="text-sm font-semibold text-text-primary truncate">
                        {user.email}
                      </p>
                    </div>
                    <div className="p-1.5">
                      <Link
                        href="/profile"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-text-primary hover:bg-background transition-colors"
                      >
                        <FiUser size={16} /> My Profile
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <MdLogout size={16} /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-semibold text-text-primary hover:text-brand-600 transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-brand-600 rounded-lg shadow-md shadow-brand-600/20 hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/30 transition-all"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg text-text-primary hover:bg-background transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-surface px-4 py-3 space-y-1 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                pathname === link.href
                  ? 'text-brand-600 bg-background'
                  : 'text-text-primary hover:bg-background'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-border mt-2">
            {user ? (
              <>
                <div className="px-3 pb-2">
                  <p className="text-xs font-medium text-text-muted">Signed in as</p>
                  <p className="text-sm font-semibold text-text-primary truncate">{user.email}</p>
                </div>
                <Link
                  href="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-text-primary hover:bg-background transition-colors"
                >
                  My Profile
                </Link>
                <button
                  onClick={() => {
                    setMobileOpen(false)
                    handleLogout()
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="space-y-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-text-primary hover:bg-background transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-center text-white bg-brand-600 shadow-md shadow-brand-600/20 hover:bg-brand-700 transition-all"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
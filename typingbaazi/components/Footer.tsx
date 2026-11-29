import Link from 'next/link'
import { FaKeyboard } from 'react-icons/fa'
import { FiMail, FiMapPin } from 'react-icons/fi'
import { FaTelegram, FaYoutube, FaInstagram, FaTwitter } from 'react-icons/fa'

const footerLinks = {
  Exams: [
    { href: '/exam-practice/ssc-cgl', label: 'SSC CGL Typing' },
    { href: '/exam-practice/ssc-chsl', label: 'SSC CHSL Typing' },
    { href: '/exam-practice/railway-ntpc', label: 'Railway NTPC Typing' },
    { href: '/exam-practice/allahabad-aro-ro', label: 'Allahabad HC RO/ARO' },
  ],
  'Learn Typing': [
    { href: '/learn-typing/english', label: 'English Typing' },
    { href: '/learn-typing/hindi', label: 'Hindi Typing' },
    { href: '/learn-typing#lessons', label: 'Free Lessons' },
    { href: '/typing-test', label: 'Free Typing Test' },
  ],
  Company: [
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/blog', label: 'Blog' },
  ],
  Legal: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms & Conditions' },
    { href: '/refund', label: 'Refund Policy' },
  ],
}

const socials = [
  { href: 'https://t.me/typingbaazi', icon: FaTelegram, label: 'Telegram' },
  { href: 'https://youtube.com/@typingbaazi', icon: FaYoutube, label: 'YouTube' },
  { href: 'https://instagram.com/typingbaazi', icon: FaInstagram, label: 'Instagram' },
  { href: 'https://twitter.com/typingbaazi', icon: FaTwitter, label: 'Twitter' },
]

export default function Footer() {
  return (
    <footer className="bg-text-primary text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-10">

          {/* Brand column */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2.5 shrink-0 group w-fit">
              <span className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center shadow-sm group-hover:bg-brand-700 transition-colors">
                <FaKeyboard className="text-white" size={18} />
              </span>
              <span className="text-xl font-extrabold tracking-tight">
                <span className="text-white">Typing</span>
                <span className="text-accent-500">Baazi</span>
              </span>
            </Link>

            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-xs">
              Government exam aspirants ke liye typing seekhne aur practice
              karne ka complete platform. SSC, Railway aur other exams ke liye
              speed aur accuracy improve karo.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-3 mt-6">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:bg-brand-600 hover:text-white hover:border-brand-600 transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            {/* Contact */}
            <div className="mt-6 space-y-2 text-sm text-slate-400">
              <a
                href="mailto:support@typingbaazi.com"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <FiMail size={14} /> support@typingbaazi.com
              </a>
              <p className="flex items-center gap-2">
                <FiMapPin size={14} /> India
              </p>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-accent-500 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400 text-center sm:text-left">
            © {new Date().getFullYear()} TypingBaazi. All rights reserved.
          </p>
          
        </div>
      </div>
    </footer>
  )
}
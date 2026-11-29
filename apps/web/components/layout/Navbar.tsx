'use client'

import { useState, Suspense } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Bell, User } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'
import { getTranslations, type SupportedLocale } from '@kaivora/i18n'

function NavbarContent() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [locale, setLocale] = useState<SupportedLocale>('en')
  const pathname = usePathname()
  const t = getTranslations(locale)

  const navLinks = [
    { label: t.nav.home, href: '/home' },
    { label: t.nav.services, href: '/services' },
    { label: t.nav.bookings, href: '/bookings' },
    { label: 'Support', href: '/support' },
  ]

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-[#173B35] flex items-center justify-center">
              <span className="text-[#E9A34A] font-black text-sm">K</span>
            </div>
            <div>
              <span className="text-xl font-black text-[#173B35] tracking-tight">KAIVORA</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors',
                  isActive(link.href)
                    ? 'text-[#173B35] font-semibold'
                    : 'text-gray-500 hover:text-[#173B35]'
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <div className="h-0.5 bg-[#E9A34A] mt-0.5 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <LanguageSwitcher locale={locale} onChange={setLocale} />
            </div>
            <Link
              href="/notifications"
              className="relative p-2 text-gray-500 hover:text-[#173B35] hover:bg-gray-50 rounded-lg transition-colors"
            >
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E9A34A] rounded-full" />
            </Link>
            <Link
              href="/profile"
              className="flex items-center gap-2 px-3 py-1.5 bg-[#173B35] text-white rounded-lg text-sm font-medium hover:bg-[#1f4d44] transition-colors"
            >
              <User size={16} />
              <span className="hidden sm:inline">Arun P.</span>
            </Link>
            <button
              className="md:hidden p-2 text-gray-500"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 mt-2 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'block py-2 px-3 rounded-lg text-sm font-medium transition-colors mb-1',
                  isActive(link.href)
                    ? 'bg-[#173B35]/10 text-[#173B35]'
                    : 'text-gray-600 hover:bg-gray-50'
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}

export function Navbar() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm h-16" />
      }
    >
      <NavbarContent />
    </Suspense>
  )
}


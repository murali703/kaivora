'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, ArrowRight, ShieldCheck, MapPin } from 'lucide-react'

export function LandingNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[#173B35]/95 backdrop-blur-md border-b border-white/10 text-white transition-all shadow-md">
      {/* Top micro-bar */}
      <div className="hidden lg:block bg-black/20 border-b border-white/5 py-1 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4 text-white/70">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} className="text-[#E9A34A]" />
              Serving all neighborhoods in <strong className="text-white">Coimbatore</strong>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-emerald-400" />
              100% Background-Verified Professionals
            </span>
          </div>
          <div className="flex items-center gap-4 text-white/70">
            <Link href="/worker/register" className="hover:text-[#E9A34A] transition-colors">
              Join as a Professional
            </Link>
            <span>•</span>
            <Link href="/admin/login" className="hover:text-[#E9A34A] transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E9A34A] to-[#d68c2d] flex items-center justify-center shadow-lg shadow-black/20 group-hover:scale-105 transition-transform">
              <span className="text-[#173B35] font-black text-xl tracking-tight">K</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-black tracking-tight text-white">KAIVORA</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-[#E9A34A]/20 text-[#E9A34A] border border-[#E9A34A]/30">
                  CBE
                </span>
              </div>
              <span className="text-[10px] text-white/60 tracking-wider uppercase -mt-0.5 hidden sm:block">
                Every Service. One Connection.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            <Link
              href="/services"
              className="text-sm font-medium text-white/90 hover:text-[#E9A34A] transition-colors"
            >
              Services
            </Link>
            <Link
              href="#how-it-works"
              className="text-sm font-medium text-white/75 hover:text-[#E9A34A] transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="#why-kaivora"
              className="text-sm font-medium text-white/75 hover:text-[#E9A34A] transition-colors"
            >
              Why Kaivora
            </Link>
            <Link
              href="#testimonials"
              className="text-sm font-medium text-white/75 hover:text-[#E9A34A] transition-colors"
            >
              Reviews
            </Link>
            <Link
              href="/worker/register"
              className="text-sm font-medium text-white/75 hover:text-[#E9A34A] transition-colors"
            >
              For Professionals
            </Link>
            <Link
              href="/admin/login"
              className="text-sm font-medium text-white/50 hover:text-white transition-colors"
            >
              Admin
            </Link>
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/worker/register"
              className="px-4 py-2 rounded-xl text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all border border-white/15"
            >
              Join as Pro
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-[#E9A34A] text-[#173B35] shadow-lg shadow-[#E9A34A]/20 hover:bg-[#efa74c] hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span>Book a Service</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/services"
              className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#E9A34A] text-[#173B35]"
            >
              Book Now
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white/40">
              Menu
            </div>
            <Link
              href="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-white/10"
            >
              All Services
            </Link>
            <Link
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10"
            >
              How It Works
            </Link>
            <Link
              href="#why-kaivora"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10"
            >
              Why Kaivora
            </Link>
            <Link
              href="#testimonials"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10"
            >
              Customer Reviews
            </Link>
            <div className="pt-2 border-t border-white/10 space-y-2">
              <Link
                href="/worker/register"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-[#E9A34A] hover:bg-white/10"
              >
                Join as Professional (Earn ₹45,000+)
              </Link>
              <Link
                href="/admin/login"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-white/60 hover:bg-white/10"
              >
                Admin Login
              </Link>
              <div className="pt-2">
                <Link
                  href="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-[#E9A34A] text-[#173B35]"
                >
                  <span>Book a Service Now</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

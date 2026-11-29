'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Check,
  MapPin,
  Clock,
  Sparkles,
  ShieldCheck,
  Copy,
  CheckCheck,
  Navigation,
  ArrowRight,
} from 'lucide-react'
import { DEMO_USER } from '@/lib/mock-data'

export default function BookConfirmPage() {
  const [copied, setCopied] = useState(false)
  const bookingNumber = 'KAI-2024-001236'

  const handleCopy = () => {
    navigator.clipboard?.writeText(bookingNumber)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-10 space-y-8 text-center">
      {/* 1. Animated Checkmark Circle */}
      <div className="flex justify-center">
        <div className="relative">
          <span className="animate-ping absolute inline-flex h-24 w-24 rounded-full bg-emerald-400 opacity-30"></span>
          <div className="relative w-24 h-24 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-xl shadow-emerald-600/30 ring-8 ring-emerald-50">
            <Check size={44} className="stroke-[3.5] animate-scale-in" />
          </div>
        </div>
      </div>

      {/* 2. Heading & Booking Number */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-4xl font-black text-[#173B35] tracking-tight">
          Booking Confirmed!
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 max-w-sm mx-auto">
          Your service request has been registered in the KAIVORA instant dispatch system.
        </p>

        <div className="pt-2 flex items-center justify-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-100 text-xs font-mono font-bold text-gray-800 border border-gray-200">
            <span>#{bookingNumber}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
              title="Copy Booking ID"
            >
              {copied ? <CheckCheck size={14} className="text-emerald-600" /> : <Copy size={14} />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Finding your professional... with animated loading dots */}
      <div className="bg-gradient-to-r from-[#173B35] via-[#1b443d] to-[#173B35] text-white rounded-3xl p-6 shadow-lg text-left relative overflow-hidden">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#E9A34A] text-[#173B35] flex items-center justify-center flex-shrink-0 shadow-md">
            <Sparkles size={24} />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-white">Finding your professional</h3>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#E9A34A] animate-bounce [animation-delay:-0.3s]" />
                <span className="w-2 h-2 rounded-full bg-[#E9A34A] animate-bounce [animation-delay:-0.15s]" />
                <span className="w-2 h-2 rounded-full bg-[#E9A34A] animate-bounce" />
              </div>
            </div>
            <p className="text-xs text-white/70 mt-1">
              Matching with 5 certified electricians within 3 km of RS Puram. Estimated dispatch in &lt; 3 mins.
            </p>
          </div>
        </div>
      </div>

      {/* 4. Service Details & Address Summary */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm text-left space-y-4">
        <h3 className="text-xs uppercase tracking-wider font-bold text-gray-400">
          Booking Summary
        </h3>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-start pb-3 border-b border-gray-100">
            <div>
              <p className="font-bold text-gray-900">Fan Repair &amp; Installation</p>
              <p className="text-xs text-gray-500">Electrician • Instant Dispatch</p>
            </div>
            <span className="font-extrabold text-[#173B35] text-sm">₹329 - ₹659</span>
          </div>

          <div className="flex items-start gap-2.5 text-xs text-gray-600">
            <MapPin size={15} className="text-[#173B35] mt-0.5 flex-shrink-0" />
            <div>
              <span className="font-bold text-gray-900 block">
                {DEMO_USER.savedAddresses[0]?.line1}, {DEMO_USER.savedAddresses[0]?.area}
              </span>
              <span>Coimbatore, Tamil Nadu - 641002</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs text-gray-600">
            <Clock size={15} className="text-[#173B35] flex-shrink-0" />
            <span>Today, arrival expected within 60 minutes</span>
          </div>
        </div>
      </div>

      {/* 5. Action Buttons */}
      <div className="space-y-3 pt-2">
        <Link
          href="/bookings/bkg-02"
          className="w-full py-4 rounded-2xl bg-[#E9A34A] text-[#173B35] text-sm font-black hover:bg-[#fab563] transition-all shadow-lg flex items-center justify-center gap-2"
        >
          <Navigation size={18} />
          <span>Track Booking</span>
        </Link>

        <Link
          href="/bookings"
          className="w-full py-3.5 rounded-2xl bg-white border border-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-50 transition-colors flex items-center justify-center"
        >
          View All Bookings
        </Link>
      </div>
    </div>
  )
}

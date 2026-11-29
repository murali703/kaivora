'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Zap, Calendar, Clock, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react'
import { SERVICES, SERVICE_CATEGORIES } from '@/lib/mock-data'
import { formatCurrency } from '@/lib/utils'

export default function BookInstantPage() {
  const router = useRouter()
  const [bookingType, setBookingType] = useState<'instant' | 'scheduled'>('instant')
  const [selectedDate, setSelectedDate] = useState('Tomorrow, 10:00 AM')

  const selectedService = SERVICES[0] // Fan Installation / Electrician default
  const category = SERVICE_CATEGORIES[0]

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header & Back Button */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-gray-700 hover:text-[#173B35] text-xs font-semibold shadow-sm transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>

        <span className="text-xs font-bold text-gray-400">Step 1 of 5</span>
      </div>

      {/* Progress Bar (1/5) */}
      <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
        <div className="bg-[#173B35] h-full w-1/5 rounded-full transition-all duration-300" />
      </div>

      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B35] tracking-tight">
          Book a Service
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Choose whether you need a technician right away or want to pick a convenient slot.
        </p>
      </div>

      {/* Two Large Cards */}
      <div className="space-y-4">
        {/* Card 1: Instant Booking */}
        <div
          onClick={() => setBookingType('instant')}
          className={`cursor-pointer rounded-3xl p-6 border-2 transition-all relative overflow-hidden ${
            bookingType === 'instant'
              ? 'border-[#173B35] bg-white shadow-lg ring-2 ring-[#173B35]/10'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                  bookingType === 'instant'
                    ? 'bg-[#E9A34A] text-[#173B35]'
                    : 'bg-gray-100 text-gray-500'
                }`}
              >
                <Zap size={24} />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-bold text-gray-900">Instant Booking</h3>
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-[#173B35] text-[10px] font-black uppercase">
                    Most Popular
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Fastest dispatch. A certified professional near RS Puram arrives at your doorstep within <strong>60 minutes</strong>.
                </p>
              </div>
            </div>

            <div
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                bookingType === 'instant'
                  ? 'border-[#173B35] bg-[#173B35] text-white'
                  : 'border-gray-300'
              }`}
            >
              {bookingType === 'instant' && <span className="text-xs">✓</span>}
            </div>
          </div>
        </div>

        {/* Card 2: Scheduled Booking */}
        <div
          onClick={() => setBookingType('scheduled')}
          className={`cursor-pointer rounded-3xl p-6 border-2 transition-all relative overflow-hidden ${
            bookingType === 'scheduled'
              ? 'border-[#173B35] bg-white shadow-lg ring-2 ring-[#173B35]/10'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                  bookingType === 'scheduled'
                    ? 'bg-[#173B35] text-[#E9A34A]'
                    : 'bg-gray-100 text-gray-500'
                }`}
              >
                <Calendar size={24} />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-bold text-gray-900">Scheduled Booking</h3>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Choose your preferred date and time slot for upcoming days. Professional arrives punctually at your chosen hour.
                </p>

                {bookingType === 'scheduled' && (
                  <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-100 text-xs font-bold text-[#173B35]">
                    <Clock size={13} />
                    <span>Slot: {selectedDate}</span>
                  </div>
                )}
              </div>
            </div>

            <div
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                bookingType === 'scheduled'
                  ? 'border-[#173B35] bg-[#173B35] text-white'
                  : 'border-gray-300'
              }`}
            >
              {bookingType === 'scheduled' && <span className="text-xs">✓</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Service Summary at Bottom */}
      <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-sm space-y-3">
        <h3 className="text-xs uppercase tracking-wider font-bold text-gray-400">
          Selected Service Summary
        </h3>

        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-base font-bold text-gray-900">{selectedService.name}</h4>
            <p className="text-xs text-gray-500">{category.name} • Coimbatore</p>
          </div>
          <div className="text-right">
            <span className="text-xs text-gray-400 block font-medium">Estimated Price</span>
            <span className="text-base font-black text-[#173B35]">
              {formatCurrency(selectedService.basePrice)}
            </span>
          </div>
        </div>

        <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
          <span className="flex items-center gap-1">
            <ShieldCheck size={13} className="text-[#173B35]" />
            Includes 30-day service warranty
          </span>
          <span>Duration: ~{selectedService.estimatedDuration} mins</span>
        </div>
      </div>

      {/* Continue CTA */}
      <div className="pt-2">
        <Link
          href={`/book/describe?type=${bookingType}`}
          className="w-full py-4 rounded-2xl bg-[#E9A34A] text-[#173B35] text-sm font-black hover:bg-[#fab563] transition-all shadow-lg flex items-center justify-center gap-2"
        >
          <span>Continue to Step 2</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  )
}

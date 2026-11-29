'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  Clock,
  ShieldCheck,
  Info,
  CheckCircle2,
  ArrowRight,
  Zap,
} from 'lucide-react'
import { SERVICES, SERVICE_CATEGORIES } from '@/lib/mock-data'

export default function BookEstimatePage() {
  const router = useRouter()
  const service = SERVICES[0]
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

        <span className="text-xs font-bold text-gray-400">Step 3 of 5</span>
      </div>

      {/* Progress Bar (3/5) */}
      <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
        <div className="bg-[#173B35] h-full w-3/5 rounded-full transition-all duration-300" />
      </div>

      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B35] tracking-tight">
          Price Estimate
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Review estimated cost range based on standard Coimbatore market rates.
        </p>
      </div>

      {/* Service Card */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#173B35]/10 text-[#173B35] text-[11px] font-bold mb-1">
            <Zap size={12} className="text-[#E9A34A]" />
            <span>{category.name}</span>
          </div>
          <h3 className="text-lg font-bold text-gray-900">{service.name}</h3>
          <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-2">
            <span className="flex items-center gap-1">
              <Clock size={12} />
              Estimated Duration: ~30-45 mins
            </span>
          </p>
        </div>

        <div className="text-right">
          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 block mb-1">
            Pay After Service
          </span>
          <span className="text-xs text-gray-400">No advance fee</span>
        </div>
      </div>

      {/* Price Breakdown Card */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-4">
        <h3 className="text-xs uppercase tracking-wider font-bold text-gray-400">
          Estimated Cost Breakdown
        </h3>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between items-center text-gray-700">
            <span>Service Charge (Labor &amp; Inspection)</span>
            <span className="font-semibold text-gray-900">₹299 - ₹599</span>
          </div>

          <div className="flex justify-between items-center text-gray-700">
            <span>Platform Service Fee</span>
            <span className="font-semibold text-gray-900">₹30 - ₹60</span>
          </div>

          <div className="flex justify-between items-center text-gray-700">
            <span>Material &amp; Spare Parts (if any)</span>
            <span className="font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md text-xs">
              Extra at MRP
            </span>
          </div>

          <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
            <div>
              <span className="text-base font-extrabold text-[#173B35] block">
                Total Estimate
              </span>
              <span className="text-[11px] text-gray-400">Inclusive of all local taxes</span>
            </div>
            <div className="text-right">
              <span className="text-xl font-black text-[#173B35]">
                ₹329 - ₹659
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Note Callout */}
      <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
        <Info size={18} className="text-amber-800 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-amber-900 leading-relaxed">
          <strong>Notice:</strong> Final price may vary based on actual work required. The technician will inspect the issue on-site and get your approval on the final quotation before beginning any work.
        </p>
      </div>

      {/* Guarantees */}
      <div className="bg-[#173B35]/5 rounded-2xl p-4 space-y-2 border border-[#173B35]/10 text-xs text-gray-700">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={15} className="text-emerald-600" />
          <span>Pay securely only after you are 100% satisfied with the work.</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck size={15} className="text-[#173B35]" />
          <span>Backed by KAIVORA 30-Day Service Guarantee.</span>
        </div>
      </div>

      {/* Confirm CTA */}
      <div className="pt-2">
        <Link
          href="/book/confirm"
          className="w-full py-4 rounded-2xl bg-[#E9A34A] text-[#173B35] text-sm font-black hover:bg-[#fab563] transition-all shadow-lg flex items-center justify-center gap-2"
        >
          <span>Confirm Booking</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  )
}

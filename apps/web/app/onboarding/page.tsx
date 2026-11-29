'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Sparkles,
  User,
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Building2,
  ShieldCheck
} from 'lucide-react'
import { COIMBATORE_AREAS } from '@/lib/mock-data'

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<number>(1)
  const [fullName, setFullName] = useState('Arun Prakash')
  const [email, setEmail] = useState('arun.prakash@example.com')
  const [selectedArea, setSelectedArea] = useState(COIMBATORE_AREAS[0] || 'RS Puram')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    if (currentStep === 1) {
      if (!fullName.trim()) return
      setCurrentStep(2)
    } else {
      setIsSubmitting(true)
      setTimeout(() => {
        setIsSubmitting(false)
        router.push('/')
      }, 600)
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F5F2] flex flex-col justify-between p-4 sm:p-6 antialiased">
      {/* Top Bar with Skip */}
      <div className="flex items-center justify-between max-w-md w-full mx-auto pt-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#173B35] flex items-center justify-center text-[#E9A34A] shadow-md">
            <Sparkles size={16} />
          </div>
          <span className="font-extrabold text-lg text-[#173B35] tracking-tight">KAIVORA</span>
        </div>

        <Link
          href="/"
          className="text-xs font-semibold text-gray-500 hover:text-gray-900 bg-white/80 hover:bg-white px-3 py-1.5 rounded-xl border border-gray-200 transition-colors shadow-sm"
        >
          Skip for now
        </Link>
      </div>

      {/* Main Card */}
      <div className="max-w-md w-full mx-auto my-auto py-8">
        <div className="bg-white rounded-3xl border border-gray-100/90 shadow-xl shadow-[#173B35]/5 p-6 sm:p-8 relative overflow-hidden">
          {/* Header */}
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#E9A34A]/20 text-[#965a11] mb-2">
              <Sparkles size={11} />
              Welcome to KAIVORA
            </span>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              Set Up Your Profile
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Personalize your home services experience in Coimbatore
            </p>
          </div>

          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-3 mb-7">
            <div
              className={`flex items-center gap-1.5 text-xs font-bold ${
                currentStep === 1 ? 'text-[#173B35]' : 'text-emerald-700'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                  currentStep === 1
                    ? 'bg-[#173B35] text-white'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                1
              </span>
              <span>Details</span>
            </div>

            <div className="w-8 h-0.5 bg-gray-200" />

            <div
              className={`flex items-center gap-1.5 text-xs font-bold ${
                currentStep === 2 ? 'text-[#173B35]' : 'text-gray-400'
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                  currentStep === 2
                    ? 'bg-[#173B35] text-white'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                2
              </span>
              <span>Preferred Area</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleNext} className="space-y-4">
            {currentStep === 1 ? (
              /* Step 1: Details */
              <div className="space-y-4 animate-in fade-in duration-200">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                    />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Arun Prakash"
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Email Address <span className="text-gray-400 font-normal">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                    />
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:border-transparent transition-all"
                    />
                  </div>
                  <span className="text-[11px] text-gray-400 mt-1 block">
                    We'll email your service invoices and payment receipts.
                  </span>
                </div>
              </div>
            ) : (
              /* Step 2: Preferred Area in Coimbatore */
              <div className="space-y-4 animate-in fade-in duration-200">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Your Primary Locality in Coimbatore
                  </label>
                  <div className="relative">
                    <MapPin
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#173B35] pointer-events-none"
                    />
                    <select
                      value={selectedArea}
                      onChange={e => setSelectedArea(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl border border-gray-200 text-sm font-semibold text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:border-transparent transition-all appearance-none"
                    >
                      {COIMBATORE_AREAS.map(area => (
                        <option key={area} value={area}>
                          {area}, Coimbatore
                        </option>
                      ))}
                    </select>
                  </div>
                  <span className="text-[11px] text-gray-400 mt-1 block">
                    Helps us instantly match you with nearby verified pros with 15-min arrival.
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100 flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-emerald-700 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-emerald-800 leading-relaxed font-medium">
                    Over <strong>45+ verified professionals</strong> are active in{' '}
                    <strong>{selectedArea}</strong> right now.
                  </p>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 bg-[#173B35] hover:bg-[#205249] text-white font-bold text-sm rounded-2xl shadow-lg shadow-[#173B35]/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{currentStep === 1 ? 'Continue to Location' : 'Get Started'}</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="text-center text-xs text-gray-400 pb-2">
        Kaivora • Crafted with care in Coimbatore
      </div>
    </div>
  )
}

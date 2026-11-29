'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react'
import { loginSchema } from '@kaivora/validation'
import { apiClient } from '@/lib/api'

export default function LoginPage() {
  const router = useRouter()
  const [phoneNumber, setPhoneNumber] = useState('9842156789')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 10)
    setPhoneNumber(val)
    if (error) setError('')
  }

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    const parsed = loginSchema.safeParse({ phone: phoneNumber })
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || 'Please enter a valid 10-digit mobile number')
      return
    }

    setIsLoading(true)
    try {
      const res = await apiClient.auth.sendOtp(phoneNumber, 'customer')
      const hint = res.dev_otp ? `&hint=${encodeURIComponent(res.dev_otp)}` : ''
      router.push(`/verify-otp?phone=${encodeURIComponent(phoneNumber)}${hint}`)
    } catch {
      // Graceful fallback if backend is offline during static preview
      router.push(`/verify-otp?phone=${encodeURIComponent(phoneNumber)}`)
    } finally {
      setIsLoading(false)
    }
  }

  const isComplete = phoneNumber.length === 10

  return (
    <div className="min-h-screen bg-[#F4F5F2] flex flex-col justify-between p-4 sm:p-6 antialiased">
      {/* Top Bar */}
      <div className="flex items-center justify-between max-w-md w-full mx-auto pt-2">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-[#173B35] flex items-center justify-center text-[#E9A34A] shadow-md group-hover:scale-105 transition-transform">
            <Sparkles size={18} />
          </div>
          <span className="font-extrabold text-xl text-[#173B35] tracking-tight">KAIVORA</span>
        </Link>
        <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-100/70 px-2.5 py-1 rounded-full">
          Coimbatore, TN
        </span>
      </div>

      {/* Main Login Card */}
      <div className="max-w-md w-full mx-auto my-auto py-8">
        <div className="bg-white rounded-3xl border border-gray-100/90 shadow-xl shadow-[#173B35]/5 p-6 sm:p-8 relative overflow-hidden">
          {/* Subtle decorative glow */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-[#E9A34A]/10 to-transparent rounded-full blur-2xl pointer-events-none" />

          {/* Heading */}
          <div className="text-center mb-7">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Welcome to Kaivora</h1>
            <p className="text-xs text-gray-500 mt-1 font-medium">
              On-demand home services in Coimbatore
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSendOTP} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                Mobile Number
              </label>
              <div className="flex rounded-2xl border border-gray-200 focus-within:border-[#173B35] focus-within:ring-2 focus-within:ring-[#173B35]/20 overflow-hidden transition-all bg-white shadow-sm">
                <div className="flex items-center gap-1.5 px-3.5 bg-gray-50 border-r border-gray-200 text-sm font-semibold text-gray-700 select-none">
                  <span className="text-base">🇮🇳</span>
                  <span>+91</span>
                </div>
                <input
                  type="tel"
                  inputMode="numeric"
                  value={phoneNumber}
                  onChange={handlePhoneChange}
                  placeholder="Enter 10-digit number"
                  maxLength={10}
                  className="flex-1 px-4 py-3.5 text-base font-medium text-gray-900 placeholder:text-gray-400 focus:outline-none"
                />
              </div>
              {error && <p className="text-xs text-red-500 mt-1.5 font-medium">{error}</p>}
            </div>

            {/* Send OTP Button */}
            <button
              type="submit"
              disabled={!isComplete || isLoading}
              className="w-full py-3.5 px-4 bg-[#173B35] hover:bg-[#205249] disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold text-sm rounded-2xl shadow-lg shadow-[#173B35]/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99]"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Send OTP</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-3 text-gray-400 font-medium">Or continue with</span>
            </div>
          </div>

          {/* Google Sign In */}
          <button
            type="button"
            onClick={() => {
              setIsLoading(true)
              setTimeout(() => {
                setIsLoading(false)
                router.push('/verify-otp?phone=9842156789')
              }, 600)
            }}
            className="w-full py-3 px-4 bg-white hover:bg-gray-50 border border-gray-200 rounded-2xl text-xs font-bold text-gray-700 flex items-center justify-center gap-2.5 transition-all shadow-sm hover:border-gray-300"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          {/* Quick Value Props */}
          <div className="mt-6 pt-5 border-t border-gray-100 flex items-center justify-around text-[11px] text-gray-500 font-medium">
            <span className="flex items-center gap-1 text-emerald-700">
              <CheckCircle2 size={13} />
              100% Background-Verified
            </span>
            <span className="flex items-center gap-1 text-emerald-700">
              <ShieldCheck size={13} />
              Upfront Pricing
            </span>
          </div>
        </div>

        {/* Terms and Privacy disclaimer at bottom */}
        <p className="text-center text-[11px] text-gray-400 mt-5 px-6 leading-relaxed">
          By continuing, you agree to Kaivora's{' '}
          <Link href="/terms" className="underline hover:text-gray-600">
            Terms of Service
          </Link>{' '}
          and acknowledge our{' '}
          <Link href="/privacy" className="underline hover:text-gray-600">
            Privacy Policy
          </Link>
          .
        </p>

        {/* Worker login link */}
        <div className="text-center mt-3">
          <Link
            href="/worker/login"
            className="text-xs font-semibold text-[#173B35] hover:underline"
          >
            Are you a service professional? Partner Portal →
          </Link>
        </div>
      </div>

      <div className="text-center text-xs text-gray-400 pb-2">
        © 2026 Kaivora Technologies. Made for Coimbatore.
      </div>
    </div>
  )
}

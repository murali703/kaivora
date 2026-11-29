'use client'

import { useState, useRef, useEffect, Suspense } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowLeft, ArrowRight, Sparkles, CheckCircle2, RotateCw } from 'lucide-react'
import { apiClient, saveAuthSession } from '@/lib/api'

function VerifyOtpContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const rawPhone = searchParams.get('phone') || '9842156789'
  const formattedPhone = `+91 ${rawPhone.slice(0, 5)} ${rawPhone.slice(5)}`

  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', ''])
  const [timer, setTimer] = useState<number>(30)
  const [canResend, setCanResend] = useState<boolean>(false)
  const [isVerifying, setIsVerifying] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  // Countdown timer
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1)
      }, 1000)
      return () => clearInterval(interval)
    } else {
      setCanResend(true)
    }
  }, [timer])

  // Focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  const handleChange = (index: number, value: string) => {
    // Only accept numeric digit
    const cleaned = value.replace(/\D/g, '')
    if (!cleaned) {
      const updated = [...otp]
      updated[index] = ''
      setOtp(updated)
      return
    }

    // Handle paste of full or partial code
    if (cleaned.length > 1) {
      const updated = [...otp]
      for (let i = 0; i < 6; i++) {
        if (cleaned[i]) {
          updated[i] = cleaned[i]
        }
      }
      setOtp(updated)
      const nextIndex = Math.min(cleaned.length, 5)
      inputRefs.current[nextIndex]?.focus()
      return
    }

    const updated = [...otp]
    updated[index] = cleaned[0]
    setOtp(updated)

    // Auto-advance to next input
    if (index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleResend = () => {
    if (!canResend) return
    setTimer(30)
    setCanResend(false)
    setOtp(['', '', '', '', '', ''])
    inputRefs.current[0]?.focus()
  }

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    const enteredCode = otp.join('')
    if (enteredCode.length !== 6) {
      setError('Please enter all 6 digits')
      return
    }

    setIsVerifying(true)
    setError('')
    try {
      const auth = await apiClient.auth.verifyOtp(rawPhone, enteredCode, 'customer')
      saveAuthSession(auth.access_token, auth.role, auth.name)
      router.push(`/onboarding?phone=${encodeURIComponent(rawPhone)}`)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Verification failed'
      if (msg.includes('Failed to fetch')) {
        router.push(`/onboarding?phone=${encodeURIComponent(rawPhone)}`)
      } else {
        setError(msg)
      }
    } finally {
      setIsVerifying(false)
    }
  }

  const isComplete = otp.every(digit => digit !== '')

  return (
    <div className="min-h-screen bg-[#F4F5F2] flex flex-col justify-between p-4 sm:p-6 antialiased">
      {/* Top Bar */}
      <div className="flex items-center justify-between max-w-md w-full mx-auto pt-2">
        <Link
          href="/login"
          className="w-10 h-10 rounded-2xl bg-white border border-gray-200/80 flex items-center justify-center text-gray-700 hover:text-[#173B35] transition-all shadow-sm"
        >
          <ArrowLeft size={18} />
        </Link>
        <div className="flex items-center gap-1.5 font-bold text-[#173B35]">
          <Sparkles size={16} className="text-[#E9A34A]" />
          <span>KAIVORA</span>
        </div>
      </div>

      {/* Main OTP Card */}
      <div className="max-w-md w-full mx-auto my-auto py-8">
        <div className="bg-white rounded-3xl border border-gray-100/90 shadow-xl shadow-[#173B35]/5 p-6 sm:p-8 relative overflow-hidden">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
              Verify Phone Number
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Code sent to <span className="font-bold text-gray-800">{formattedPhone}</span>
            </p>
            <Link
              href="/login"
              className="text-xs font-semibold text-[#173B35] hover:underline mt-1 inline-block"
            >
              Change phone number
            </Link>
          </div>

          <form onSubmit={handleVerify} className="space-y-6">
            {/* 6 Digit Input Boxes */}
            <div className="flex justify-between gap-2 sm:gap-2.5">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={el => {
                    inputRefs.current[idx] = el
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={e => handleChange(idx, e.target.value)}
                  onKeyDown={e => handleKeyDown(idx, e)}
                  className={`w-12 h-14 sm:w-13 sm:h-16 text-center text-xl font-bold rounded-2xl border transition-all ${
                    digit
                      ? 'border-[#173B35] bg-[#173B35]/5 text-[#173B35]'
                      : 'border-gray-200 bg-white text-gray-900 focus:border-[#173B35] focus:ring-2 focus:ring-[#173B35]/20'
                  } outline-none shadow-sm`}
                />
              ))}
            </div>

            {error && <p className="text-xs text-center text-red-500 font-medium">{error}</p>}

            {/* Timer and Resend Action */}
            <div className="text-center">
              {!canResend ? (
                <p className="text-xs text-gray-500 font-medium">
                  Resend code in{' '}
                  <span className="font-bold text-gray-700">
                    0:{timer < 10 ? `0${timer}` : timer}
                  </span>
                </p>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-xs font-bold text-[#173B35] hover:underline flex items-center gap-1.5 mx-auto"
                >
                  <RotateCw size={13} />
                  Resend OTP
                </button>
              )}
            </div>

            {/* Verify & Continue Button */}
            <button
              type="submit"
              disabled={!isComplete || isVerifying}
              className="w-full py-3.5 px-4 bg-[#173B35] hover:bg-[#205249] disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold text-sm rounded-2xl shadow-lg shadow-[#173B35]/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99]"
            >
              {isVerifying ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Verify & Continue</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Demo hint */}
          <div className="mt-6 pt-4 border-t border-gray-100 text-center">
            <span className="text-[11px] text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-200/60 inline-flex items-center gap-1">
              <CheckCircle2 size={12} className="text-emerald-600" />
              Demo mode: Enter any 6 digits (e.g. 1 2 3 4 5 6)
            </span>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-gray-400 pb-2">
        Kaivora Home Services • Secure OTP Authentication
      </div>
    </div>
  )
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F4F5F2] flex items-center justify-center text-sm font-semibold text-gray-500">Loading...</div>}>
      <VerifyOtpContent />
    </Suspense>
  )
}

'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Phone,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Lock,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react'

export default function WorkerLoginPage() {
  const router = useRouter()
  const [phoneNumber, setPhoneNumber] = useState('9876543210')
  const [otpSent, setOtpSent] = useState(false)
  const [otpCode, setOtpCode] = useState(['', '', '', '', '', ''])
  const [timer, setTimer] = useState(30)
  const [isLoading, setIsLoading] = useState(false)

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault()
    if (!phoneNumber || phoneNumber.length < 10) {
      alert('Please enter a valid 10-digit mobile number')
      return
    }
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setOtpSent(true)
      setTimer(30)
    }, 600)
  }

  const handleOtpChange = (index: number, val: string) => {
    if (val.length > 1) val = val.slice(-1)
    const nextOtp = [...otpCode]
    nextOtp[index] = val
    setOtpCode(nextOtp)

    // Auto-focus next input
    if (val && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      nextInput?.focus()
    }
  }

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      router.push('/worker/dashboard')
    }, 600)
  }

  return (
    <div className="min-h-screen bg-[#F4F5F2] flex flex-col justify-center items-center p-4 font-sans selection:bg-[#E9A34A]/30">
      <div className="max-w-md w-full space-y-6">
        {/* Logo and Partner Label */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-12 h-12 rounded-2xl bg-[#173B35] text-white flex items-center justify-center font-black text-2xl shadow-md">
              K
            </div>
            <div className="text-left">
              <span className="text-2xl font-black tracking-wider text-[#173B35] block leading-none">
                KAIVORA
              </span>
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#B46D08]">
                WORKER PORTAL
              </span>
            </div>
          </Link>
          <p className="text-xs text-gray-500 pt-1">
            Access your service assignments, daily earnings & customer ratings
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-xl space-y-6">
          {!otpSent ? (
            /* PHONE INPUT VIEW */
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">
                  Registered Mobile Number
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-4 rounded-l-2xl border border-r-0 border-gray-200 bg-gray-50 text-gray-700 font-bold text-sm">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="98765 43210"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                    className="flex-1 px-4 py-3 rounded-r-2xl border border-gray-200 focus:outline-none focus:border-[#173B35] text-sm font-medium tracking-wide"
                  />
                </div>
                <span className="text-[11px] text-gray-400 mt-1.5 block">
                  A 6-digit OTP will be sent via SMS
                </span>
              </div>

              {/* Demo Worker Pill */}
              <button
                type="button"
                onClick={() => setPhoneNumber('9876543210')}
                className="w-full p-2.5 rounded-xl bg-gray-50 border border-gray-200 text-left text-xs flex items-center justify-between hover:bg-gray-100 transition"
              >
                <div>
                  <span className="font-bold text-gray-800 block">Demo Partner: Rajan Kumar</span>
                  <span className="text-[10px] text-gray-500">Electrician (+91 98765 43210)</span>
                </div>
                <span className="text-[11px] font-bold text-[#173B35]">Auto Fill</span>
              </button>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-4 rounded-2xl bg-[#173B35] hover:bg-[#122e2a] text-white text-xs font-extrabold shadow-md transition flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <span>Sending OTP...</span>
                ) : (
                  <>
                    <span>Send Verification OTP</span>
                    <ArrowRight size={14} className="text-[#E9A34A]" />
                  </>
                )}
              </button>
            </form>
          ) : (
            /* OTP INPUT VIEW */
            <form onSubmit={handleVerifyOtp} className="space-y-5 animate-in fade-in duration-200">
              <div className="text-center space-y-1">
                <span className="text-xs font-semibold text-gray-500">
                  Enter 6-digit OTP sent to
                </span>
                <div className="flex items-center justify-center gap-1.5 font-bold text-gray-900 text-sm">
                  <span>+91 {phoneNumber}</span>
                  <button
                    type="button"
                    onClick={() => setOtpSent(false)}
                    className="text-xs text-[#173B35] hover:underline ml-1"
                  >
                    Edit
                  </button>
                </div>
              </div>

              {/* 6 OTP boxes */}
              <div className="flex items-center justify-center gap-2">
                {otpCode.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    className="w-11 h-12 text-center text-lg font-bold border-2 border-gray-200 rounded-xl focus:border-[#173B35] focus:outline-none"
                  />
                ))}
              </div>

              <div className="text-center text-xs text-gray-400">
                Demo code: enter any 6 digits (e.g. 1 2 3 4 5 6)
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-md transition flex items-center justify-center gap-2"
              >
                {isLoading ? 'Verifying...' : 'Verify OTP & Enter Portal'}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setTimer(30)}
                  className="text-xs font-semibold text-gray-500 hover:text-gray-800"
                >
                  Didn't receive code? Resend in 0:{timer < 10 ? `0${timer}` : timer}
                </button>
              </div>
            </form>
          )}

          {/* Links for Registration and Customer Login */}
          <div className="pt-4 border-t border-gray-100 space-y-2.5 text-center text-xs">
            <div>
              <span className="text-gray-500">New service professional? </span>
              <Link
                href="/worker/register"
                className="font-bold text-[#173B35] hover:underline"
              >
                Register here →
              </Link>
            </div>

            <div>
              <span className="text-gray-400">Are you a customer? </span>
              <Link
                href="/login"
                className="font-semibold text-gray-700 hover:text-[#173B35] hover:underline"
              >
                Customer login here
              </Link>
            </div>
          </div>
        </div>

        {/* Security badge */}
        <div className="text-center text-[11px] text-gray-400 flex items-center justify-center gap-1.5">
          <ShieldCheck size={14} className="text-[#173B35]" />
          <span>Kaivora 256-bit Encrypted Partner Authentication</span>
        </div>
      </div>
    </div>
  )
}

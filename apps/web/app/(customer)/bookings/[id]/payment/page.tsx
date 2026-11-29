'use client'

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import {
  ArrowLeft,
  QrCode,
  CreditCard,
  Building,
  Banknote,
  ShieldCheck,
  Lock,
  CheckCircle2,
  Zap,
} from 'lucide-react'
import { BOOKINGS } from '@/lib/mock-data'
import { formatCurrency } from '@/lib/utils'
import { LoadingSkeleton } from '@/components/ui/StateFeedback'

export default function BookingPaymentPage() {
  return (
    <Suspense fallback={<div className="p-6 max-w-2xl mx-auto"><LoadingSkeleton rows={4} /></div>}>
      <BookingPaymentPageContent />
    </Suspense>
  )
}

function BookingPaymentPageContent({
  params,
}: {
  params?: Promise<{ id: string }>
}) {
  const routeParams = useParams()
  const router = useRouter()
  const bookingId = (routeParams?.id as string) || 'bkg-02'

  const booking = BOOKINGS.find((b) => b.id === bookingId) || BOOKINGS[1]
  const amount = booking.finalPrice || booking.estimatedPrice || 599

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'cash'>('upi')
  const [upiId, setUpiId] = useState('arun.prakash@okhdfcbank')
  const [isProcessing, setIsProcessing] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handlePay = () => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      setIsSuccess(true)
      setTimeout(() => {
        router.push(`/bookings/${booking.id}`)
      }, 1500)
    }, 1200)
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Bar with Back */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-gray-700 hover:text-[#173B35] text-xs font-semibold shadow-sm transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>

        <span className="text-xs font-mono text-gray-400">#{booking.bookingNumber}</span>
      </div>

      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B35] tracking-tight">
          Payment
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Complete payment for {booking.service?.name || 'Home Service'}
        </p>
      </div>

      {/* Amount Card */}
      <div className="bg-[#173B35] text-white rounded-3xl p-6 shadow-lg flex items-center justify-between">
        <div>
          <span className="text-xs font-bold text-[#E9A34A] uppercase tracking-wider block">
            Total Payable
          </span>
          <span className="text-3xl font-black">{formatCurrency(amount)}</span>
          <p className="text-[11px] text-white/60 mt-0.5">Includes GST and platform insurance</p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-[#E9A34A]">
          <Lock size={24} />
        </div>
      </div>

      {/* Payment Method Selector */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block">
          Select Payment Method
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { id: 'upi', label: 'UPI / QR', icon: QrCode },
            { id: 'card', label: 'Cards', icon: CreditCard },
            { id: 'netbanking', label: 'Net Banking', icon: Building },
            { id: 'cash', label: 'Cash', icon: Banknote },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setPaymentMethod(id as any)}
              className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center gap-1.5 cursor-pointer ${
                paymentMethod === id
                  ? 'border-[#173B35] bg-white text-[#173B35] shadow-md ring-2 ring-[#173B35]/10 font-bold'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 font-medium'
              }`}
            >
              <Icon size={20} className={paymentMethod === id ? 'text-[#E9A34A]' : 'text-gray-400'} />
              <span className="text-xs">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Method Specific Details */}
      {paymentMethod === 'upi' && (
        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-6">
          {/* QR Code Placeholder */}
          <div className="text-center space-y-3">
            <div className="inline-block p-4 rounded-3xl bg-[#F4F5F2] border border-gray-200 shadow-inner">
              <div className="w-44 h-44 rounded-2xl bg-white border border-dashed border-gray-300 flex flex-col items-center justify-center relative p-3">
                <QrCode size={110} className="text-[#173B35]" />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-9 h-9 rounded-lg bg-[#E9A34A] text-[#173B35] font-black flex items-center justify-center text-xs shadow-md">
                    K
                  </div>
                </div>
              </div>
            </div>
            <p className="text-xs font-bold text-gray-700">Scan QR Code</p>
            <p className="text-[11px] text-gray-400">Compatible with Google Pay, PhonePe, Paytm, CRED</p>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="border-t border-gray-200 w-full" />
            <span className="bg-white px-3 text-xs text-gray-400 font-semibold absolute">
              Or pay using UPI ID
            </span>
          </div>

          {/* UPI ID Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700 block">Enter Virtual Payment Address (VPA)</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="yourname@okhdfcbank"
                className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#173B35]"
              />
              <button
                type="button"
                className="px-4 py-2.5 bg-gray-100 text-gray-700 hover:bg-gray-200 text-xs font-bold rounded-xl transition-colors"
              >
                Verify
              </button>
            </div>
          </div>
        </div>
      )}

      {paymentMethod === 'card' && (
        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-4 text-xs">
          <div>
            <label className="font-bold text-gray-700 block mb-1">Card Number</label>
            <input
              type="text"
              placeholder="4532 •••• •••• 8891"
              defaultValue="4532 8901 2345 8891"
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl font-mono"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-gray-700 block mb-1">Valid Thru</label>
              <input
                type="text"
                placeholder="MM/YY"
                defaultValue="08/28"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl"
              />
            </div>
            <div>
              <label className="font-bold text-gray-700 block mb-1">CVV</label>
              <input
                type="password"
                placeholder="•••"
                defaultValue="123"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl"
              />
            </div>
          </div>
        </div>
      )}

      {paymentMethod === 'netbanking' && (
        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-3">
          <p className="text-xs font-bold text-gray-700">Popular Indian Banks</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank'].map((bank, i) => (
              <label
                key={i}
                className="p-3 border border-gray-200 rounded-xl flex items-center gap-2 hover:bg-gray-50 cursor-pointer"
              >
                <input type="radio" name="bank" defaultChecked={i === 1} className="text-[#173B35]" />
                <span className="font-medium text-gray-800">{bank}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {paymentMethod === 'cash' && (
        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-2">
          <h3 className="text-sm font-bold text-gray-900">Pay Cash on Delivery</h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            Please hand over exact cash of {formatCurrency(amount)} to the technician after job completion. You will instantly receive a digital SMS invoice.
          </p>
        </div>
      )}

      {/* Pay CTA Button */}
      <button
        type="button"
        disabled={isProcessing || isSuccess}
        onClick={handlePay}
        className="w-full py-4 rounded-2xl bg-[#E9A34A] text-[#173B35] text-sm font-black hover:bg-[#fab563] transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
      >
        {isSuccess ? (
          <>
            <CheckCircle2 size={18} className="text-emerald-800" />
            <span>Payment Successful! Redirecting...</span>
          </>
        ) : isProcessing ? (
          <>
            <div className="w-4 h-4 border-2 border-[#173B35] border-t-transparent rounded-full animate-spin" />
            <span>Processing securely...</span>
          </>
        ) : (
          <>
            <Lock size={16} />
            <span>Pay {formatCurrency(amount)}</span>
          </>
        )}
      </button>

      {/* Razorpay Branding & Security Note */}
      <div className="text-center space-y-2 pt-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-gray-500">
          <ShieldCheck size={16} className="text-emerald-600" />
          <span>Secure payment powered by <strong>Razorpay</strong></span>
        </div>
        <p className="text-[10px] text-gray-400">
          PCI-DSS Level 1 compliant. Your financial credentials are never stored on KAIVORA servers.
        </p>
      </div>
    </div>
  )
}

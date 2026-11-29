'use client'

import { Suspense, useMemo } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import {
  ArrowLeft,
  Download,
  Share2,
  Printer,
  CheckCircle2,
  Building2,
  ShieldCheck,
} from 'lucide-react'
import { BOOKINGS, DEMO_USER } from '@/lib/mock-data'
import { formatCurrency, formatDate } from '@/lib/utils'
import { LoadingSkeleton } from '@/components/ui/StateFeedback'

export default function DigitalInvoicePage() {
  return (
    <Suspense fallback={<div className="p-6 max-w-2xl mx-auto"><LoadingSkeleton rows={4} /></div>}>
      <DigitalInvoicePageContent />
    </Suspense>
  )
}

function DigitalInvoicePageContent({
  params,
}: {
  params?: Promise<{ id: string }>
}) {
  const routeParams = useParams()
  const router = useRouter()
  const bookingId = (routeParams?.id as string) || 'bkg-01'

  const booking = useMemo(() => {
    return BOOKINGS.find((b) => b.id === bookingId) || BOOKINGS[0]
  }, [bookingId])

  const worker = booking.worker || {
    id: 'wkr-01',
    name: 'Rajan Kumar',
    phone: '+91 98765 43210',
  }

  const invoiceNumber = `INV-${booking.bookingNumber.replace('KAI-', '')}`
  const totalAmount = booking.finalPrice || booking.estimatedPrice || 349
  const baseServiceAmount = Math.round(totalAmount / 1.18)
  const gstAmount = totalAmount - baseServiceAmount
  const platformFee = Math.round(totalAmount * 0.1)

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Navigation & Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-gray-700 hover:text-[#173B35] text-xs font-semibold shadow-sm transition-colors w-fit cursor-pointer"
        >
          <ArrowLeft size={16} />
          <span>Back to Booking</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => alert('Invoice sharing link copied to clipboard!')}
            className="px-4 py-2 rounded-xl bg-white border border-gray-200 hover:bg-gray-50 text-xs font-bold text-gray-700 shadow-sm flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Share2 size={14} />
            <span>Share</span>
          </button>
          <button
            type="button"
            onClick={() => window.print?.()}
            className="px-4 py-2 rounded-xl bg-[#173B35] hover:bg-[#1f4d44] text-xs font-bold text-white shadow-sm flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download size={14} />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Digital Invoice Printable Sheet */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-lg space-y-8">
        {/* Invoice Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-6 pb-6 border-b border-gray-100">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-9 h-9 rounded-xl bg-[#173B35] text-[#E9A34A] flex items-center justify-center font-black text-sm">
                K
              </div>
              <span className="text-xl font-black text-[#173B35] tracking-tight">KAIVORA</span>
            </div>
            <p className="text-xs text-gray-500">Kaivora Technologies India Pvt. Ltd.</p>
            <p className="text-[11px] text-gray-400">GSTIN: 33AAACK9842K1Z9</p>
            <p className="text-[11px] text-gray-400">Coimbatore, Tamil Nadu, India — 641001</p>
          </div>

          <div className="text-left sm:text-right">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E9A34A] block mb-0.5">
              Tax Invoice
            </span>
            <h2 className="text-lg font-mono font-bold text-gray-900">{invoiceNumber}</h2>
            <p className="text-xs text-gray-500 mt-1">Date: {formatDate(booking.createdAt)}</p>
            <p className="text-xs text-gray-400">Ref: #{booking.bookingNumber}</p>
          </div>
        </div>

        {/* Customer & Worker Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-5 rounded-2xl bg-[#F4F5F2] text-xs">
          <div>
            <span className="font-bold text-gray-400 uppercase tracking-wider block mb-1">
              Billed To (Customer)
            </span>
            <p className="text-sm font-bold text-gray-900">{DEMO_USER.name}</p>
            <p className="text-gray-600 mt-0.5">{booking.address.line1}, {booking.address.area}</p>
            <p className="text-gray-600">{booking.address.city}, Tamil Nadu - {booking.address.pincode}</p>
            <p className="text-gray-600 mt-1">Phone: {DEMO_USER.phone}</p>
          </div>

          <div>
            <span className="font-bold text-gray-400 uppercase tracking-wider block mb-1">
              Service Fulfilled By
            </span>
            <p className="text-sm font-bold text-gray-900">{worker.name}</p>
            <p className="text-gray-600 mt-0.5">Professional Partner ID: #{worker.id}</p>
            <p className="text-gray-600">Category: {booking.service?.name || 'Home Maintenance'}</p>
            <p className="text-gray-600 mt-1">Verified Background Checked</p>
          </div>
        </div>

        {/* Service Breakdown Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-200 text-gray-400 uppercase tracking-wider">
                <th className="py-3 font-bold">Service Description</th>
                <th className="py-3 font-bold text-center">Qty</th>
                <th className="py-3 font-bold text-right">Rate</th>
                <th className="py-3 font-bold text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-4">
                  <p className="font-bold text-gray-900 text-sm">{booking.service?.name}</p>
                  <p className="text-gray-500 text-[11px] mt-0.5">
                    Standard home service diagnostic and labor included.
                  </p>
                </td>
                <td className="py-4 text-center font-medium text-gray-700">1</td>
                <td className="py-4 text-right font-medium text-gray-700">
                  {formatCurrency(totalAmount - platformFee)}
                </td>
                <td className="py-4 text-right font-bold text-gray-900">
                  {formatCurrency(totalAmount - platformFee)}
                </td>
              </tr>
              <tr>
                <td className="py-4">
                  <p className="font-bold text-gray-900 text-sm">Platform &amp; Insurance Protection Fee</p>
                  <p className="text-gray-500 text-[11px] mt-0.5">
                    KAIVORA 30-Day Workmanship Warranty coverage.
                  </p>
                </td>
                <td className="py-4 text-center font-medium text-gray-700">1</td>
                <td className="py-4 text-right font-medium text-gray-700">
                  {formatCurrency(platformFee)}
                </td>
                <td className="py-4 text-right font-bold text-gray-900">
                  {formatCurrency(platformFee)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Financial Summary */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pt-4 border-t border-gray-200">
          <div className="space-y-1 text-xs">
            <span className="font-bold text-gray-400 uppercase tracking-wider block">
              Payment Status
            </span>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
              <CheckCircle2 size={13} className="text-emerald-600" />
              <span>PAID IN FULL via {booking.paymentMethod?.toUpperCase() || 'UPI'}</span>
            </div>
            <p className="text-[11px] text-gray-400 mt-1">Transaction Ref: TXN-892348923</p>
          </div>

          <div className="w-full sm:w-64 space-y-2 text-xs">
            <div className="flex justify-between text-gray-600">
              <span>Taxable Amount</span>
              <span>{formatCurrency(baseServiceAmount)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>CGST (9%)</span>
              <span>{formatCurrency(Math.round(gstAmount / 2))}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>SGST (9%)</span>
              <span>{formatCurrency(Math.round(gstAmount / 2))}</span>
            </div>
            <div className="pt-2 border-t border-gray-200 flex justify-between text-sm font-black text-[#173B35]">
              <span>Total Paid</span>
              <span>{formatCurrency(totalAmount)}</span>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="pt-6 border-t border-gray-100 text-center text-[11px] text-gray-400 space-y-1">
          <p>This is a computer-generated invoice and requires no physical signature.</p>
          <p>For questions or warranty claims, contact support@kaivora.in or call +91 98421 56789.</p>
        </div>
      </div>
    </div>
  )
}

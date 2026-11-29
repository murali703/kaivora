'use client'

import { Suspense, useMemo } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import {
  ArrowLeft,
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  FileText,
  Star,
  CheckCircle2,
  AlertCircle,
  Navigation,
  CreditCard,
  ShieldCheck,
} from 'lucide-react'
import { BOOKINGS } from '@/lib/mock-data'
import { WorkerAvatar } from '@/components/ui/WorkerAvatar'
import { StarRating } from '@/components/ui/StarRating'
import { Badge } from '@/components/ui/Badge'
import { LoadingSkeleton } from '@/components/ui/StateFeedback'
import {
  formatCurrency,
  formatDateTime,
  getStatusColor,
  getStatusLabel,
} from '@/lib/utils'

export default function BookingDetailPage() {
  return (
    <Suspense fallback={<div className="p-6 max-w-2xl mx-auto"><LoadingSkeleton rows={4} /></div>}>
      <BookingDetailPageContent />
    </Suspense>
  )
}

function BookingDetailPageContent({
  params,
}: {
  params?: Promise<{ id: string }>
}) {
  const routeParams = useParams()
  const router = useRouter()
  const bookingId = (routeParams?.id as string) || 'bkg-02'

  const booking = useMemo(() => {
    return BOOKINGS.find((b) => b.id === bookingId) || BOOKINGS[1]
  }, [bookingId])

  const isActive = ['requested', 'searching', 'accepted', 'worker_arriving', 'in_progress'].includes(
    booking.status
  )
  const isCompleted = booking.status === 'completed' || booking.status === 'paid'

  const servicePrice = booking.estimatedPrice || 599
  const platformFee = Math.round(servicePrice * 0.1)
  const workerEarning = servicePrice - platformFee
  const totalPrice = booking.finalPrice || servicePrice

  const getStatusBanner = () => {
    switch (booking.status) {
      case 'worker_arriving':
        return {
          bg: 'bg-emerald-900 text-white',
          title: 'Professional is on the way!',
          subtitle: 'Prakash T is heading towards RS Puram. ETA: ~12 minutes.',
          icon: Navigation,
        }
      case 'in_progress':
        return {
          bg: 'bg-amber-600 text-white',
          title: 'Work In Progress',
          subtitle: 'The professional is currently carrying out the service.',
          icon: Clock,
        }
      case 'completed':
      case 'paid':
        return {
          bg: 'bg-[#173B35] text-white',
          title: 'Service Completed Successfully',
          subtitle: 'Job verified and completed with KAIVORA 30-day warranty.',
          icon: CheckCircle2,
        }
      case 'cancelled':
        return {
          bg: 'bg-red-700 text-white',
          title: 'Booking Cancelled',
          subtitle: 'This service was cancelled. Any advance charges have been refunded.',
          icon: AlertCircle,
        }
      default:
        return {
          bg: 'bg-[#173B35] text-white',
          title: getStatusLabel(booking.status),
          subtitle: 'Booking request confirmed and under process.',
          icon: CheckCircle2,
        }
    }
  }

  const banner = getStatusBanner()
  const BannerIcon = banner.icon

  return (
    <div className="pb-24 max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Bar with Back */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-gray-700 hover:text-[#173B35] text-xs font-semibold shadow-sm transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} />
          <span>Back to Bookings</span>
        </button>

        <span className="text-xs font-mono font-bold text-gray-500">
          {booking.bookingNumber}
        </span>
      </div>

      {/* 1. Status Banner */}
      <div className={`rounded-3xl p-6 shadow-md ${banner.bg} flex items-start gap-4`}>
        <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
          <BannerIcon size={24} className="text-white" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs uppercase tracking-wider font-extrabold text-[#E9A34A]">
              Status Update
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold">{banner.title}</h2>
          <p className="text-xs sm:text-sm text-white/80 mt-1">{banner.subtitle}</p>
        </div>
      </div>

      {/* Live Tracking CTA for Active Bookings */}
      {isActive && (
        <div className="bg-gradient-to-r from-[#E9A34A] to-[#f4b568] rounded-3xl p-5 shadow-lg flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-[#173B35]">
            <div className="w-10 h-10 rounded-2xl bg-white/30 backdrop-blur-md flex items-center justify-center">
              <Navigation size={20} className="animate-bounce" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base">Track Live Location</h3>
              <p className="text-xs font-medium text-[#173B35]/80">
                View real-time map GPS and professional ETA
              </p>
            </div>
          </div>
          <Link
            href={`/bookings/${booking.id}/track`}
            className="px-5 py-2.5 bg-[#173B35] text-white text-xs font-bold rounded-xl hover:bg-[#1f4d44] transition-colors shadow-md whitespace-nowrap"
          >
            Live Map 🛰️
          </Link>
        </div>
      )}

      {/* 2. Worker Card */}
      {booking.worker && (
        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs uppercase tracking-wider font-bold text-gray-400">
              Assigned Professional
            </h3>
            <Link
              href={`/workers/${booking.worker.id}`}
              className="text-xs font-bold text-[#173B35] hover:text-[#E9A34A]"
            >
              View Profile →
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <WorkerAvatar
                name={booking.worker.name}
                avatar={booking.worker.avatar}
                initials={booking.worker.initials}
                size="lg"
                isOnline={booking.worker.isOnline}
              />
              <div>
                <h4 className="text-base font-bold text-gray-900">{booking.worker.name}</h4>
                <div className="flex items-center gap-2 mt-0.5">
                  <StarRating rating={booking.worker.rating} size="sm" showValue />
                  <span className="text-xs text-gray-400">
                    ({booking.worker.totalCompletedJobs} jobs)
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={`tel:${booking.worker.phone}`}
                className="px-4 py-2 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <Phone size={14} className="text-[#173B35]" />
                <span>Call</span>
              </a>
              <button
                type="button"
                onClick={() => alert(`Starting chat with ${booking.worker?.name}`)}
                className="px-4 py-2 rounded-xl bg-[#173B35]/10 text-[#173B35] hover:bg-[#173B35]/20 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <MessageCircle size={14} />
                <span>Chat</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Service Details Card */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-4">
        <h3 className="text-xs uppercase tracking-wider font-bold text-gray-400">
          Service Information
        </h3>

        <div className="flex items-start justify-between">
          <div>
            <h4 className="text-lg font-bold text-gray-900">{booking.service.name}</h4>
            <p className="text-xs text-gray-500 mt-0.5">
              Type: {booking.bookingType === 'instant' ? '⚡ Instant Dispatch' : '📅 Scheduled Appointment'}
            </p>
          </div>
          <span className="text-base font-extrabold text-[#173B35]">
            {formatCurrency(totalPrice)}
          </span>
        </div>

        {booking.problemDescription && (
          <div className="bg-[#F4F5F2] rounded-2xl p-4 text-xs text-gray-700 leading-relaxed">
            <span className="font-bold text-gray-900 block mb-1">Issue Description:</span>
            {booking.problemDescription}
          </div>
        )}

        <div className="flex items-center gap-4 text-xs text-gray-500 pt-2 border-t border-gray-100">
          <span className="flex items-center gap-1">
            <Clock size={14} />
            Booked on {formatDateTime(booking.createdAt)}
          </span>
        </div>
      </div>

      {/* 4. Address Card */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-2">
        <h3 className="text-xs uppercase tracking-wider font-bold text-gray-400">
          Service Location
        </h3>
        <div className="flex items-start gap-3 pt-1">
          <div className="w-8 h-8 rounded-xl bg-[#173B35]/10 flex items-center justify-center text-[#173B35] mt-0.5 flex-shrink-0">
            <MapPin size={16} />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">
              {booking.address.label || 'Home Address'}
            </p>
            <p className="text-xs text-gray-600 leading-relaxed mt-0.5">
              {booking.address.line1}, {booking.address.area}, {booking.address.city} - {booking.address.pincode}
            </p>
          </div>
        </div>
      </div>

      {/* 5. Price Breakdown & Payment Status */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs uppercase tracking-wider font-bold text-gray-400">
            Payment Breakdown
          </h3>
          <Badge
            variant={booking.paymentStatus === 'completed' ? 'success' : 'warning'}
            className="capitalize"
          >
            Payment: {booking.paymentStatus}
          </Badge>
        </div>

        <div className="space-y-2 text-xs">
          <div className="flex justify-between text-gray-600">
            <span>Service Base Charge</span>
            <span className="font-medium text-gray-900">{formatCurrency(servicePrice)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Platform Service &amp; Safety Fee (10%)</span>
            <span className="font-medium text-gray-900">{formatCurrency(platformFee)}</span>
          </div>
          <div className="flex justify-between text-gray-400 italic">
            <span>Worker Direct Payout</span>
            <span>{formatCurrency(workerEarning)}</span>
          </div>
          <div className="pt-3 border-t border-gray-100 flex justify-between text-sm font-extrabold text-[#173B35]">
            <span>Total Amount</span>
            <span>{formatCurrency(totalPrice)}</span>
          </div>
        </div>
      </div>

      {/* 6. Action Buttons Bar */}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Link
          href={`/bookings/${booking.id}/invoice`}
          className="flex-1 min-w-[140px] px-4 py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-800 text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
        >
          <FileText size={16} />
          <span>Get Invoice</span>
        </Link>

        {isCompleted && (
          <Link
            href={`/bookings/${booking.id}/review`}
            className="flex-1 min-w-[140px] px-4 py-3 rounded-xl bg-[#E9A34A] text-[#173B35] text-xs font-black flex items-center justify-center gap-2 hover:bg-[#fab563] shadow-md transition-colors"
          >
            <Star size={16} className="fill-[#173B35]" />
            <span>Rate &amp; Review</span>
          </Link>
        )}

        {booking.paymentStatus === 'pending' && (
          <Link
            href={`/bookings/${booking.id}/payment`}
            className="flex-1 min-w-[140px] px-4 py-3 rounded-xl bg-[#173B35] text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#1f4d44] shadow-md transition-colors"
          >
            <CreditCard size={16} />
            <span>Pay {formatCurrency(totalPrice)}</span>
          </Link>
        )}
      </div>
    </div>
  )
}

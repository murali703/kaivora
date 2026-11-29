'use client'

import { Suspense, useMemo } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import {
  ArrowLeft,
  Star,
  ShieldCheck,
  Briefcase,
  CheckCircle,
  MapPin,
  Phone,
  Calendar,
  Award,
  Clock,
  MessageCircle,
} from 'lucide-react'
import { WORKERS, REVIEWS } from '@/lib/mock-data'
import { WorkerAvatar } from '@/components/ui/WorkerAvatar'
import { StarRating } from '@/components/ui/StarRating'
import { Badge } from '@/components/ui/Badge'
import { formatDate } from '@/lib/utils'
import { LoadingSkeleton } from '@/components/ui/StateFeedback'

export default function WorkerProfilePage() {
  return (
    <Suspense fallback={<div className="p-6 max-w-3xl mx-auto"><LoadingSkeleton rows={4} /></div>}>
      <WorkerProfilePageContent />
    </Suspense>
  )
}

function WorkerProfilePageContent({
  params,
}: {
  params?: Promise<{ id: string }>
}) {
  const routeParams = useParams()
  const router = useRouter()
  const workerId = (routeParams?.id as string) || 'wkr-01'

  const worker = useMemo(() => {
    return WORKERS.find((w) => w.id === workerId) || WORKERS[0]
  }, [workerId])

  const reviews = useMemo(() => {
    const list = REVIEWS.filter((r) => r.workerId === worker.id)
    return list.length > 0 ? list : REVIEWS
  }, [worker])

  return (
    <div className="pb-28 max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Back Button */}
      <button
        type="button"
        onClick={() => router.back()}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-gray-700 hover:text-[#173B35] text-xs font-semibold shadow-sm transition-colors cursor-pointer"
      >
        <ArrowLeft size={16} />
        <span>Back</span>
      </button>

      {/* Worker Header Card */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
          <div className="relative">
            <WorkerAvatar
              name={worker.name}
              avatar={worker.avatar}
              initials={worker.initials}
              size="xl"
              isOnline={worker.isOnline}
              className="w-24 h-24 text-2xl border-4 border-white shadow-lg"
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div>
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <h1 className="text-2xl font-black text-gray-900">{worker.name}</h1>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <ShieldCheck size={12} />
                    Verified Pro
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-500 mt-0.5">
                  {worker.skills[0]?.categoryName || 'Home Services Expert'} • Coimbatore
                </p>
              </div>

              <div className="inline-flex items-center justify-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full ${
                    worker.isOnline
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      worker.isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-gray-400'
                    }`}
                  />
                  {worker.isOnline ? 'Available Now' : 'Offline'}
                </span>
              </div>
            </div>

            {/* Rating display */}
            <div className="flex items-center justify-center sm:justify-start gap-3 mt-3">
              <StarRating rating={worker.rating} size="md" showValue />
              <span className="text-xs text-gray-400">
                ({worker.totalReviews} verified reviews)
              </span>
            </div>

            {/* Key stats cards */}
            <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-gray-100 text-center">
              <div className="bg-[#F4F5F2] rounded-2xl p-3">
                <div className="flex items-center justify-center gap-1 text-gray-500 text-xs font-medium mb-1">
                  <Briefcase size={13} />
                  <span>Experience</span>
                </div>
                <p className="text-base font-extrabold text-[#173B35]">
                  {worker.experience} Years
                </p>
              </div>

              <div className="bg-[#F4F5F2] rounded-2xl p-3">
                <div className="flex items-center justify-center gap-1 text-gray-500 text-xs font-medium mb-1">
                  <CheckCircle size={13} className="text-emerald-600" />
                  <span>Jobs Done</span>
                </div>
                <p className="text-base font-extrabold text-[#173B35]">
                  {worker.totalCompletedJobs}+
                </p>
              </div>

              <div className="bg-[#F4F5F2] rounded-2xl p-3">
                <div className="flex items-center justify-center gap-1 text-gray-500 text-xs font-medium mb-1">
                  <Award size={13} className="text-[#E9A34A]" />
                  <span>Satisfaction</span>
                </div>
                <p className="text-base font-extrabold text-[#173B35]">99.4%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-3">
        <h2 className="text-lg font-bold text-[#173B35]">About Professional</h2>
        <p className="text-sm text-gray-600 leading-relaxed">{worker.bio}</p>
        <p className="text-xs text-gray-400 pt-2 border-t border-gray-50 flex items-center gap-1.5">
          <Calendar size={13} />
          <span>Active professional on KAIVORA since March 2022</span>
        </p>
      </div>

      {/* Skills & Services Chips */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-3">
        <h2 className="text-lg font-bold text-[#173B35]">Skills & Services Offered</h2>
        <div className="flex flex-wrap gap-2">
          {worker.skills.map((skill, index) => (
            <div
              key={index}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#173B35]/5 border border-[#173B35]/10 text-xs font-bold text-[#173B35]"
            >
              <CheckCircle size={13} className="text-[#E9A34A]" />
              <span>{skill.serviceName}</span>
              <span className="text-[10px] text-gray-400 font-normal">({skill.categoryName})</span>
            </div>
          ))}
        </div>
      </div>

      {/* Service Areas Chips */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#173B35]">Service Areas in Coimbatore</h2>
          <span className="text-xs text-gray-400">Usually responds within 15 min</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {worker.serviceAreas.map((area, index) => (
            <span
              key={index}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-gray-100 text-gray-700 text-xs font-semibold"
            >
              <MapPin size={12} className="text-[#173B35]" />
              {area}
            </span>
          ))}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#173B35]">Recent Customer Reviews</h2>
          <span className="text-xs font-bold text-[#173B35]">
            ★ {worker.rating} ({worker.totalReviews} total)
          </span>
        </div>

        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="p-4 rounded-2xl bg-[#F4F5F2] border border-gray-100 space-y-2"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{review.customerName}</h4>
                  <p className="text-[11px] text-gray-400">{formatDate(review.createdAt)}</p>
                </div>
                <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg border border-gray-200">
                  <Star size={12} className="fill-[#E9A34A] text-[#E9A34A]" />
                  <span className="text-xs font-bold text-gray-800">{review.rating}.0</span>
                </div>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed italic">
                &ldquo;{review.comment}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 py-3.5 px-4 shadow-2xl">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <div className="hidden sm:block">
            <p className="text-xs text-gray-400">Direct Booking</p>
            <p className="text-sm font-bold text-[#173B35]">{worker.name}</p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={`tel:${worker.phone}`}
              className="flex-1 sm:flex-initial px-5 py-3 rounded-xl border-2 border-[#173B35] text-[#173B35] text-xs sm:text-sm font-bold hover:bg-[#173B35]/5 transition-colors flex items-center justify-center gap-2"
            >
              <Phone size={16} />
              <span>Call Pro</span>
            </a>

            <Link
              href={`/book/instant?workerId=${worker.id}`}
              className="flex-[2] sm:flex-initial px-8 py-3 rounded-xl bg-[#E9A34A] text-[#173B35] text-xs sm:text-sm font-black hover:bg-[#f2b059] transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>Book Now</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

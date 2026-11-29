'use client'

import { Suspense, useState, useMemo } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Star, Check, CheckCircle2, ShieldCheck, Heart } from 'lucide-react'
import { BOOKINGS } from '@/lib/mock-data'
import { WorkerAvatar } from '@/components/ui/WorkerAvatar'
import { LoadingSkeleton } from '@/components/ui/StateFeedback'

export default function BookingReviewPage() {
  return (
    <Suspense fallback={<div className="p-6 max-w-2xl mx-auto"><LoadingSkeleton rows={4} /></div>}>
      <BookingReviewPageContent />
    </Suspense>
  )
}

function BookingReviewPageContent({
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
    initials: 'RK',
    avatar: null,
  }

  const [rating, setRating] = useState(5)
  const [hoverRating, setHoverRating] = useState(0)
  const [reviewText, setReviewText] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>(['On Time', 'Professional', 'Good Work'])
  const [isSubmitted, setIsSubmitted] = useState(false)

  const tags = ['On Time', 'Professional', 'Good Work', 'Clean Work', 'Polite & Courteous', 'Great Pricing']

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag))
    } else {
      setSelectedTags([...selectedTags, tag])
    }
  }

  const ratingLabels = ['', 'Needs Improvement', 'Fair Experience', 'Good Service', 'Very Good', 'Exceptional!']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => {
      router.push(`/bookings/${booking.id}`)
    }, 1800)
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
          Rate Your Experience
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Your feedback rewards hard-working pros and helps your Coimbatore neighbors.
        </p>
      </div>

      {/* Worker Card Summary */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm flex items-center gap-4">
        <WorkerAvatar
          name={worker.name}
          avatar={worker.avatar}
          initials={worker.initials}
          size="lg"
        />
        <div>
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
            Service Performed by
          </span>
          <h3 className="text-base font-bold text-gray-900">{worker.name}</h3>
          <p className="text-xs text-gray-500 mt-0.5">{booking.service?.name}</p>
        </div>
      </div>

      {isSubmitted ? (
        <div className="bg-white rounded-3xl border border-gray-100 p-10 text-center shadow-lg space-y-3">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 size={36} />
          </div>
          <h2 className="text-xl font-black text-gray-900">Thank You for Your Feedback!</h2>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            Your 5-star rating and review have been published. Redirecting to booking summary...
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm space-y-6">
          {/* 5 Large Interactive Star Buttons */}
          <div className="text-center space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block">
              How would you rate this service?
            </label>

            <div className="flex items-center justify-center gap-2 pt-2">
              {[1, 2, 3, 4, 5].map((star) => {
                const isFilled = (hoverRating || rating) >= star
                return (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                    className="p-1 sm:p-2 rounded-2xl hover:scale-110 transition-transform cursor-pointer focus:outline-none"
                  >
                    <Star
                      size={36}
                      className={`transition-colors ${
                        isFilled
                          ? 'fill-[#E9A34A] text-[#E9A34A]'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            <p className="text-sm font-extrabold text-[#173B35] h-5">
              {ratingLabels[hoverRating || rating]}
            </p>
          </div>

          {/* Quick Tags Chips */}
          <div className="space-y-2 pt-2 border-t border-gray-100">
            <label className="text-xs font-bold text-gray-700 block">
              What went especially well?
            </label>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => {
                const isSelected = selectedTags.includes(tag)
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#173B35] text-white shadow-sm'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {isSelected && <span className="mr-1">✓</span>}
                    {tag}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Text Area */}
          <div className="space-y-1.5 pt-2 border-t border-gray-100">
            <label className="text-xs font-bold text-gray-700 block">
              Write your review (Optional)
            </label>
            <textarea
              rows={4}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Tell others about the punctuality, cleanliness, quality of repair..."
              className="w-full p-4 text-xs sm:text-sm bg-[#F4F5F2] border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#173B35] placeholder:text-gray-400 resize-none"
            />
          </div>

          {/* Submit Review Button */}
          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-[#E9A34A] text-[#173B35] text-sm font-black hover:bg-[#fab563] transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <Heart size={16} className="fill-[#173B35]" />
            <span>Submit Review</span>
          </button>
        </form>
      )}
    </div>
  )
}

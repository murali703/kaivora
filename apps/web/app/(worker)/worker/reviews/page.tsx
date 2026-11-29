'use client'

import React, { useState } from 'react'
import {
  Star,
  ThumbsUp,
  MessageCircle,
  Filter,
  CheckCircle2,
  Calendar,
  Sparkles,
} from 'lucide-react'
import { REVIEWS } from '@/lib/mock-data'

export default function WorkerReviewsPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | '5' | '4' | '3'>('all')

  const ratingSummary = {
    average: 4.8,
    totalReviews: 142,
    satisfactionRate: 98,
    breakdown: [
      { stars: 5, percentage: 78, count: 111 },
      { stars: 4, percentage: 15, count: 21 },
      { stars: 3, percentage: 5, count: 7 },
      { stars: 2, percentage: 1, count: 2 },
      { stars: 1, percentage: 1, count: 1 },
    ],
  }

  // Enriched reviews from REVIEWS mock data
  const reviewItems = [
    {
      ...REVIEWS[0],
      serviceName: 'Ceiling Fan Installation & Wiring',
      area: 'RS Puram',
      dateFormatted: '20 Nov 2024',
      helpfulCount: 6,
    },
    {
      ...REVIEWS[1],
      serviceName: 'Switchboard Repair & MCB Replacement',
      area: 'Saibaba Colony',
      dateFormatted: '18 Nov 2024',
      helpfulCount: 4,
    },
    {
      ...REVIEWS[2],
      serviceName: 'Concealed Living Room Light Fitting',
      area: 'Peelamedu',
      dateFormatted: '15 Nov 2024',
      helpfulCount: 2,
    },
    {
      id: 'rev-04',
      bookingId: 'bkg-14',
      workerId: 'wkr-01',
      customerId: 'usr-04',
      customerName: 'Anand Ramasamy',
      rating: 5,
      comment: 'Very polite professional. Arrived exactly within the 30-min arrival window. Tested the wiring multiple times to ensure full safety. 10/10 service!',
      createdAt: '2024-11-10T11:20:00Z',
      serviceName: 'Exhaust Fan Installation',
      area: 'Gandhipuram',
      dateFormatted: '10 Nov 2024',
      helpfulCount: 8,
    },
  ]

  const filteredReviews = reviewItems.filter((r) => {
    if (activeFilter === 'all') return true
    return r.rating === parseInt(activeFilter)
  })

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-gray-900 tracking-tight">
            Customer Reviews & Ratings
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Feedback from home service bookings across Coimbatore
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold shadow-sm">
          <Sparkles size={13} className="text-[#E9A34A]" />
          <span>Top Rated Partner</span>
        </div>
      </div>

      {/* Rating Overview Card */}
      <section className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          {/* Big Rating Number */}
          <div className="sm:col-span-5 text-center sm:text-left flex flex-col items-center sm:items-start justify-center border-b sm:border-b-0 sm:border-r border-gray-100 pb-4 sm:pb-0 sm:pr-4">
            <span className="text-5xl font-black text-gray-900 tracking-tight">
              {ratingSummary.average}
            </span>
            <div className="flex items-center gap-1 my-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={18}
                  className="text-[#E9A34A]"
                  fill={star <= 4.8 ? '#E9A34A' : 'none'}
                />
              ))}
            </div>
            <span className="text-xs font-semibold text-gray-500">
              Based on {ratingSummary.totalReviews} verified reviews
            </span>
            <span className="mt-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
              {ratingSummary.satisfactionRate}% Customer Satisfaction
            </span>
          </div>

          {/* Rating Breakdown Progress Bars */}
          <div className="sm:col-span-7 space-y-2">
            {ratingSummary.breakdown.map((row) => (
              <div key={row.stars} className="flex items-center gap-2.5 text-xs">
                <span className="font-bold text-gray-700 w-6 flex items-center gap-0.5">
                  {row.stars} <Star size={10} fill="#E9A34A" className="text-[#E9A34A]" />
                </span>
                <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${row.percentage}%` }}
                    className="h-full bg-[#173B35] rounded-full transition-all duration-500"
                  />
                </div>
                <span className="font-semibold text-gray-500 w-10 text-right">
                  {row.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Review Filters */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
        <button
          onClick={() => setActiveFilter('all')}
          className={`px-3.5 py-1.5 rounded-xl font-bold transition whitespace-nowrap ${
            activeFilter === 'all'
              ? 'bg-[#173B35] text-white shadow-sm'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          All Reviews ({ratingSummary.totalReviews})
        </button>
        <button
          onClick={() => setActiveFilter('5')}
          className={`px-3 py-1.5 rounded-xl font-bold transition whitespace-nowrap flex items-center gap-1 ${
            activeFilter === '5'
              ? 'bg-[#173B35] text-white shadow-sm'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <span>5 Star</span>
          <span className="text-[10px] opacity-80">(111)</span>
        </button>
        <button
          onClick={() => setActiveFilter('4')}
          className={`px-3 py-1.5 rounded-xl font-bold transition whitespace-nowrap flex items-center gap-1 ${
            activeFilter === '4'
              ? 'bg-[#173B35] text-white shadow-sm'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <span>4 Star</span>
          <span className="text-[10px] opacity-80">(21)</span>
        </button>
        <button
          onClick={() => setActiveFilter('3')}
          className={`px-3 py-1.5 rounded-xl font-bold transition whitespace-nowrap flex items-center gap-1 ${
            activeFilter === '3'
              ? 'bg-[#173B35] text-white shadow-sm'
              : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <span>3 Star</span>
          <span className="text-[10px] opacity-80">(7)</span>
        </button>
      </div>

      {/* Review Cards List */}
      <section className="space-y-3.5">
        {filteredReviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-3 hover:border-gray-200 transition"
          >
            {/* Customer & Rating Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 text-emerald-900 font-extrabold flex items-center justify-center text-xs shadow-sm">
                  {rev.customerName
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-sm text-gray-900">
                      {rev.customerName}
                    </h3>
                    <CheckCircle2 size={12} className="text-emerald-600" />
                  </div>
                  <span className="text-[11px] text-gray-400">
                    {rev.area} • {rev.dateFormatted}
                  </span>
                </div>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-0.5 bg-amber-50 px-2 py-1 rounded-lg border border-amber-200/60">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={13}
                    className="text-[#E9A34A]"
                    fill={s <= rev.rating ? '#E9A34A' : 'none'}
                  />
                ))}
              </div>
            </div>

            {/* Service Tag */}
            <div className="text-[11px] font-semibold text-[#173B35] bg-[#173B35]/5 px-2.5 py-1 rounded-lg inline-block">
              Service: {rev.serviceName}
            </div>

            {/* Comment */}
            <p className="text-xs text-gray-700 leading-relaxed">
              "{rev.comment}"
            </p>

            {/* Helpful and response bar */}
            <div className="pt-2 border-t border-gray-50 flex items-center justify-between text-xs text-gray-500">
              <span className="text-[11px] text-emerald-800 font-semibold flex items-center gap-1">
                <ThumbsUp size={12} /> {rev.helpfulCount} customers found this helpful
              </span>
              <button
                onClick={() => alert('Reply dialog opened')}
                className="text-xs font-semibold text-[#173B35] hover:underline"
              >
                Reply as Partner
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}

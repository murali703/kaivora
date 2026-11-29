'use client'

import { useState } from 'react'
import {
  Star, MessageSquare, Flag, Eye, EyeOff, CheckCircle2,
  Filter, Search, AlertTriangle, ArrowUpDown, X, Check,
  ThumbsUp, ShieldAlert, Sparkles, User
} from 'lucide-react'
import { formatDate } from '@/lib/utils'

type ReviewStatus = 'Published' | 'Hidden' | 'Flagged'

interface ReviewItem {
  id: string
  bookingRef: string
  customerName: string
  workerName: string
  serviceName: string
  category: string
  rating: number
  comment: string
  date: string
  status: ReviewStatus
  workerReply?: string
}

const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'REV-8432',
    bookingRef: 'KAI-2024-001248',
    customerName: 'Karthik Raja',
    workerName: 'Selvam R.',
    serviceName: 'Full Home Deep Cleaning',
    category: 'Cleaning',
    rating: 5,
    comment: 'Extremely professional deep cleaning. Balcony, windows and kitchen shine like new! Selvam brought top-grade equipment and completed before schedule.',
    date: '2026-11-25',
    status: 'Published',
    workerReply: 'Thank you so much Karthik sir! Glad you loved our service.',
  },
  {
    id: 'REV-8431',
    bookingRef: 'KAI-2024-001247',
    customerName: 'Priya Venkatesh',
    workerName: 'Rajan K.',
    serviceName: 'Fan Installation',
    category: 'Electrician',
    rating: 5,
    comment: 'Rajan arrived within 15 mins of booking dispatch. Quick ceiling fan bracket fitting and tested cleanly without any wobble.',
    date: '2026-11-25',
    status: 'Published',
  },
  {
    id: 'REV-8430',
    bookingRef: 'KAI-2024-001246',
    customerName: 'Suresh Babu',
    workerName: 'Prakash T.',
    serviceName: 'AC Gas Refill',
    category: 'AC Technician',
    rating: 1,
    comment: 'AC stopped cooling 2 hours after he left. Disappointed with the gas pressure check. Opened a formal dispute CMP-2024-001.',
    date: '2026-11-25',
    status: 'Flagged',
  },
  {
    id: 'REV-8429',
    bookingRef: 'KAI-2024-001245',
    customerName: 'Lakshmi Krishnan',
    workerName: 'Murugan S.',
    serviceName: 'Pipe Leak Fix',
    category: 'Plumber',
    rating: 5,
    comment: 'Murugan replaced the rusted under-sink joint quickly without any mess. Top notch work and transparent billing.',
    date: '2026-11-25',
    status: 'Published',
  },
  {
    id: 'REV-8428',
    bookingRef: 'KAI-2024-001242',
    customerName: 'Meena Soundar',
    workerName: 'Murugan S.',
    serviceName: 'Bathroom Plumbing',
    category: 'Plumber',
    rating: 2,
    comment: 'Arrived 50 minutes late without any phone update. Work quality was acceptable but demeanor was impatient.',
    date: '2026-11-24',
    status: 'Published',
  },
  {
    id: 'REV-8427',
    bookingRef: 'KAI-2024-001239',
    customerName: 'Anandhi Raman',
    workerName: 'Rajan K.',
    serviceName: 'Switchboard Wiring',
    category: 'Electrician',
    rating: 4,
    comment: 'Good work on the circuit breakers, but took longer than estimated. Overall neatly finished wiring.',
    date: '2026-11-24',
    status: 'Published',
  },
  {
    id: 'REV-8426',
    bookingRef: 'KAI-2024-001235',
    customerName: 'Karthik Raja',
    workerName: 'Selvam R.',
    serviceName: 'Floor Cleaning',
    category: 'Cleaning',
    rating: 2,
    comment: 'Bathroom marble border discolored with harsh descaling chemical. Awaiting supervisor inspection callback.',
    date: '2026-11-24',
    status: 'Flagged',
  },
  {
    id: 'REV-8425',
    bookingRef: 'KAI-2024-001228',
    customerName: 'Venkatesh Prasad',
    workerName: 'Dinesh P.',
    serviceName: 'Washing Machine Repair',
    category: 'Appliance Repair',
    rating: 1,
    comment: 'Demanded extra cash payment offline and argued when told about Kaivora app invoice. Inappropriate conduct.',
    date: '2026-11-23',
    status: 'Flagged',
  },
  {
    id: 'REV-8424',
    bookingRef: 'KAI-2024-001225',
    customerName: 'Radhika Swaminathan',
    workerName: 'Prakash T.',
    serviceName: 'Split AC Servicing',
    category: 'AC Technician',
    rating: 5,
    comment: 'High pressure foam wash was thorough. AC is cooling the master bedroom super fast now. Prakash is highly skilled!',
    date: '2026-11-23',
    status: 'Published',
  },
  {
    id: 'REV-8423',
    bookingRef: 'KAI-2024-001220',
    customerName: 'Gayathri Devi',
    workerName: 'Senthil V.',
    serviceName: 'Kitchen Sink Plumbing',
    category: 'Plumber',
    rating: 3,
    comment: 'Decent job initially, but slight water drip occurred the next morning from the compression nut.',
    date: '2026-11-22',
    status: 'Published',
  },
  {
    id: 'REV-8422',
    bookingRef: 'KAI-2024-001215',
    customerName: 'Balaji S.',
    workerName: 'Anbu R.',
    serviceName: 'Door Lock & Hinges',
    category: 'Carpenter',
    rating: 5,
    comment: 'Godrej mortise lock fitted with surgical precision. Anbu is a true master carpenter. Cleaned wood shavings too.',
    date: '2026-11-22',
    status: 'Published',
  },
  {
    id: 'REV-8421',
    bookingRef: 'KAI-2024-001210',
    customerName: 'Revathi K.',
    workerName: 'Vijay K.',
    serviceName: 'AC Outdoor Unit Mount',
    category: 'AC Technician',
    rating: 5,
    comment: 'Neat heavy-duty bracket installation on balcony wall. Very polite and well mannered technician.',
    date: '2026-11-21',
    status: 'Published',
  },
  {
    id: 'REV-8420',
    bookingRef: 'KAI-2024-001205',
    customerName: 'Nithya S.',
    workerName: 'Selvam R.',
    serviceName: 'Full Home Deep Cleaning',
    category: 'Cleaning',
    rating: 3,
    comment: 'Overall clean, but skipped balcony glass sliding doors and exhaust fans. Could have been more thorough.',
    date: '2026-11-20',
    status: 'Published',
  },
  {
    id: 'REV-8419',
    bookingRef: 'KAI-2024-001198',
    customerName: 'Shanthi Narayanan',
    workerName: 'Dinesh P.',
    serviceName: 'Washing Machine Drum Fix',
    category: 'Appliance Repair',
    rating: 4,
    comment: 'Technician resolved the noisy spinning drum sound after replacement of balance springs. Running quietly now.',
    date: '2026-11-20',
    status: 'Published',
  },
  {
    id: 'REV-8418',
    bookingRef: 'KAI-2024-001190',
    customerName: 'Ganesh Moorthy',
    workerName: 'Ramesh B.',
    serviceName: 'Living Room Painting',
    category: 'Painter',
    rating: 5,
    comment: 'Smooth Asian Paints Royale finish, zero paint drops on the floorboards. Finished on schedule with masking tape protection.',
    date: '2026-11-19',
    status: 'Published',
  },
]

const RATING_DISTRIBUTION = [
  { stars: 5, pct: 68, count: 5733 },
  { stars: 4, pct: 22, count: 1855 },
  { stars: 3, pct: 6, count: 506 },
  { stars: 2, pct: 2, count: 169 },
  { stars: 1, pct: 2, count: 169 },
]

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS)
  const [ratingFilter, setRatingFilter] = useState<'All' | number>('All')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [flaggedOnly, setFlaggedOnly] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedReview, setSelectedReview] = useState<ReviewItem | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  const handleUpdateStatus = (id: string, newStatus: ReviewStatus) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    )
    if (selectedReview?.id === id) {
      setSelectedReview((prev) => (prev ? { ...prev, status: newStatus } : null))
    }
    showToast(`Review ${id} status set to ${newStatus}.`)
  }

  const flaggedCount = reviews.filter((r) => r.status === 'Flagged').length

  const filteredReviews = reviews.filter((r) => {
    const matchesRating = ratingFilter === 'All' || r.rating === ratingFilter
    const matchesCat = categoryFilter === 'All' || r.category === categoryFilter
    const matchesFlag = !flaggedOnly || r.status === 'Flagged'
    const q = searchQuery.toLowerCase()
    const matchesSearch =
      r.customerName.toLowerCase().includes(q) ||
      r.workerName.toLowerCase().includes(q) ||
      r.bookingRef.toLowerCase().includes(q) ||
      r.comment.toLowerCase().includes(q) ||
      r.serviceName.toLowerCase().includes(q)
    return matchesRating && matchesCat && matchesFlag && matchesSearch
  })

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-[#173B35] text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 border border-[#E9A34A]/40 text-sm animate-in fade-in slide-in-from-top-2">
          <Check size={18} className="text-[#E9A34A]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#173B35] tracking-tight">
              Reviews & Ratings
            </h1>
            {flaggedCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-700 border border-red-200 flex items-center gap-1">
                <Flag size={12} />
                <span>{flaggedCount} Flagged</span>
              </span>
            )}
          </div>
          <p className="text-stone-500 text-sm mt-0.5">
            Monitor verified customer feedback, manage disputes, and moderate public testimonials
          </p>
        </div>

        <button
          onClick={() => setFlaggedOnly(!flaggedOnly)}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border shadow-sm ${
            flaggedOnly
              ? 'bg-red-600 text-white border-red-600'
              : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-50'
          }`}
        >
          <Flag size={14} className={flaggedOnly ? 'text-white' : 'text-red-500'} />
          <span>{flaggedOnly ? 'Showing Flagged Reviews' : 'Show Flagged Only'}</span>
        </button>
      </div>

      {/* Overview Stats + Rating Distribution Bars Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 4 Overview Stats Cards (7 cols) */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-4">
          {/* Tile 1: Avg Rating */}
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-stone-500">
              <span className="text-xs font-bold uppercase tracking-wider">Avg Platform Rating</span>
              <Star size={18} className="fill-[#E9A34A] text-[#E9A34A]" />
            </div>
            <div className="mt-3">
              <div className="text-4xl font-black text-[#173B35]">4.7 ★</div>
              <div className="text-[11px] text-stone-400 mt-1">Based on 8,432 verified jobs</div>
            </div>
          </div>

          {/* Tile 2: Total Reviews */}
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-stone-500">
              <span className="text-xs font-bold uppercase tracking-wider">Total Reviews</span>
              <MessageSquare size={18} className="text-[#173B35]" />
            </div>
            <div className="mt-3">
              <div className="text-4xl font-black text-stone-900">8,432</div>
              <div className="text-[11px] text-emerald-600 font-semibold mt-1">+412 added this month</div>
            </div>
          </div>

          {/* Tile 3: 5-Star Reviews */}
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-stone-500">
              <span className="text-xs font-bold uppercase tracking-wider">5-Star Reviews</span>
              <Sparkles size={18} className="text-amber-500" />
            </div>
            <div className="mt-3">
              <div className="text-4xl font-black text-[#173B35]">68%</div>
              <div className="text-[11px] text-stone-400 mt-1">5,733 five-star ratings</div>
            </div>
          </div>

          {/* Tile 4: Response Rate */}
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between text-stone-500">
              <span className="text-xs font-bold uppercase tracking-wider">Partner Response Rate</span>
              <CheckCircle2 size={18} className="text-emerald-600" />
            </div>
            <div className="mt-3">
              <div className="text-4xl font-black text-emerald-700">94%</div>
              <div className="text-[11px] text-stone-400 mt-1">Within 24 hours of review</div>
            </div>
          </div>
        </div>

        {/* Rating Distribution Bars (5 cols) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500 mb-3">
              Rating Breakdown
            </h2>
            <div className="space-y-2.5">
              {RATING_DISTRIBUTION.map((item) => (
                <div
                  key={item.stars}
                  onClick={() => setRatingFilter(ratingFilter === item.stars ? 'All' : item.stars)}
                  className="flex items-center gap-3 text-xs cursor-pointer group"
                >
                  <span className="w-10 font-bold text-stone-700 flex items-center gap-1 group-hover:text-[#173B35]">
                    {item.stars} <Star size={11} className="fill-amber-400 text-amber-400" />
                  </span>
                  <div className="flex-1 h-2.5 bg-stone-100 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${item.pct}%` }}
                      className={`h-full rounded-full transition-all duration-300 ${
                        item.stars >= 4
                          ? 'bg-[#173B35]'
                          : item.stars === 3
                          ? 'bg-[#E9A34A]'
                          : 'bg-red-500'
                      }`}
                    />
                  </div>
                  <span className="w-12 text-right font-bold text-stone-800">{item.pct}%</span>
                  <span className="w-14 text-right text-stone-400 text-[11px]">({item.count})</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 text-[11px] text-stone-400 text-center border-t border-stone-100 pt-3">
            Click any rating tier to filter the reviews list below
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {/* Rating filter tabs */}
          <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-xl">
            {(['All', 5, 4, 3, 2, 1] as ('All' | number)[]).map((star) => (
              <button
                key={String(star)}
                onClick={() => setRatingFilter(star)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                  ratingFilter === star
                    ? 'bg-[#173B35] text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <span>{star}</span>
                {star !== 'All' && <Star size={11} className={ratingFilter === star ? 'fill-white text-white' : 'fill-amber-400 text-amber-400'} />}
              </button>
            ))}
          </div>

          {/* Service Category filter */}
          <div className="flex items-center gap-1.5 bg-stone-50 px-3 py-1.5 rounded-xl border border-stone-200 text-xs font-semibold text-stone-700">
            <span className="text-stone-400">Category:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-transparent font-bold text-[#173B35] focus:outline-none cursor-pointer"
            >
              <option value="All">All Categories</option>
              <option value="AC Technician">AC Technician</option>
              <option value="Cleaning">Cleaning</option>
              <option value="Electrician">Electrician</option>
              <option value="Plumber">Plumber</option>
              <option value="Appliance Repair">Appliance Repair</option>
              <option value="Carpenter">Carpenter</option>
              <option value="Painter">Painter</option>
            </select>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative min-w-[280px]">
          <Search size={16} className="absolute inset-y-0 left-3.5 my-auto text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search customer, worker, booking, or comment..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-200 bg-stone-50 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Reviews Table (15 entries) */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50/80 border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500 font-bold">
                <th className="py-3.5 px-4">Booking #</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Worker</th>
                <th className="py-3.5 px-4">Service</th>
                <th className="py-3.5 px-4 text-center">Rating</th>
                <th className="py-3.5 px-4 max-w-sm">Comment Preview</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs">
              {filteredReviews.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-10 text-center text-stone-400">
                    No reviews match the selected filter criteria.
                  </td>
                </tr>
              ) : (
                filteredReviews.map((rev) => (
                  <tr key={rev.id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#173B35] whitespace-nowrap">
                      {rev.bookingRef}
                    </td>

                    <td className="py-3.5 px-4 font-bold text-stone-900 whitespace-nowrap">
                      {rev.customerName}
                    </td>

                    <td className="py-3.5 px-4 text-stone-700 whitespace-nowrap">
                      {rev.workerName}
                    </td>

                    <td className="py-3.5 px-4 text-stone-600 whitespace-nowrap">
                      <span className="font-semibold">{rev.serviceName}</span>
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 font-extrabold px-2 py-0.5 rounded ${
                          rev.rating >= 4
                            ? 'bg-emerald-50 text-emerald-800'
                            : rev.rating === 3
                            ? 'bg-amber-50 text-amber-800'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        <Star size={11} className={rev.rating >= 4 ? 'fill-emerald-600 text-emerald-600' : 'fill-amber-500 text-amber-500'} />
                        {rev.rating}★
                      </span>
                    </td>

                    <td className="py-3.5 px-4 max-w-xs truncate text-stone-600" title={rev.comment}>
                      "{rev.comment}"
                    </td>

                    <td className="py-3.5 px-4 text-stone-500 whitespace-nowrap">
                      {formatDate(rev.date)}
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          rev.status === 'Published'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : rev.status === 'Hidden'
                            ? 'bg-stone-100 text-stone-600 border border-stone-200'
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}
                      >
                        {rev.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => setSelectedReview(rev)}
                          title="View Full Review"
                          className="p-1.5 rounded-lg border border-stone-200 hover:bg-stone-100 text-stone-700 transition-colors"
                        >
                          <Eye size={13} />
                        </button>

                        {rev.status !== 'Published' && (
                          <button
                            onClick={() => handleUpdateStatus(rev.id, 'Published')}
                            title="Publish Review"
                            className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-[11px] transition-colors"
                          >
                            Publish
                          </button>
                        )}

                        {rev.status !== 'Hidden' && (
                          <button
                            onClick={() => handleUpdateStatus(rev.id, 'Hidden')}
                            title="Hide Review from public page"
                            className="px-2 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-[11px] transition-colors"
                          >
                            Hide
                          </button>
                        )}

                        {rev.status !== 'Flagged' && (
                          <button
                            onClick={() => handleUpdateStatus(rev.id, 'Flagged')}
                            title="Flag for Disciplinary review"
                            className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
                          >
                            <Flag size={13} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review Inspection Modal */}
      {selectedReview && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-stone-200 relative animate-in fade-in zoom-in-95">
            <button
              onClick={() => setSelectedReview(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100"
            >
              <X size={18} />
            </button>

            <div className="border-b border-stone-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-[#173B35]">
                  {selectedReview.id}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    selectedReview.status === 'Published'
                      ? 'bg-emerald-100 text-emerald-800'
                      : selectedReview.status === 'Hidden'
                      ? 'bg-stone-100 text-stone-700'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {selectedReview.status}
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#173B35] mt-1">
                Review & Rating Inspection
              </h2>
            </div>

            <div className="py-4 space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1 font-black text-amber-700 text-lg">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className={
                          i < selectedReview.rating
                            ? 'fill-amber-500 text-amber-500'
                            : 'text-stone-300'
                        }
                      />
                    ))}
                    <span className="ml-2 text-base">{selectedReview.rating}.0 / 5.0</span>
                  </div>
                  <span className="text-stone-500">{formatDate(selectedReview.date)}</span>
                </div>
                <p className="text-sm text-stone-900 leading-relaxed font-medium">
                  "{selectedReview.comment}"
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                  <span className="text-stone-400 block mb-0.5">Customer</span>
                  <div className="font-bold text-stone-900">{selectedReview.customerName}</div>
                  <div className="text-[11px] text-stone-400">Verified Consumer</div>
                </div>

                <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                  <span className="text-stone-400 block mb-0.5">Worker Partner</span>
                  <div className="font-bold text-stone-900">{selectedReview.workerName}</div>
                  <div className="text-[11px] text-stone-400">{selectedReview.category}</div>
                </div>
              </div>

              {selectedReview.workerReply && (
                <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-100">
                  <span className="font-bold text-emerald-900 block mb-1">Worker Response:</span>
                  <p className="text-stone-700 italic">"{selectedReview.workerReply}"</p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleUpdateStatus(selectedReview.id, 'Published')}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                >
                  Publish
                </button>
                <button
                  onClick={() => handleUpdateStatus(selectedReview.id, 'Hidden')}
                  className="px-3 py-1.5 rounded-xl bg-stone-200 hover:bg-stone-300 text-stone-700 font-bold text-xs"
                >
                  Hide
                </button>
                <button
                  onClick={() => handleUpdateStatus(selectedReview.id, 'Flagged')}
                  className="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs"
                >
                  Flag
                </button>
              </div>

              <button
                onClick={() => setSelectedReview(null)}
                className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-600 text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

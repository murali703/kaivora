'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Calendar, Plus, Clock, Search, ShieldCheck } from 'lucide-react'
import { BOOKINGS } from '@/lib/mock-data'
import { BookingCard } from '@/components/booking/BookingCard'

export default function BookingsHistoryPage() {
  const [activeTab, setActiveTab] = useState<'All' | 'Active' | 'Completed' | 'Cancelled'>('All')

  const filterBookings = () => {
    switch (activeTab) {
      case 'Active':
        return BOOKINGS.filter((b) =>
          ['requested', 'searching', 'accepted', 'worker_arriving', 'in_progress'].includes(b.status)
        )
      case 'Completed':
        return BOOKINGS.filter((b) => ['completed', 'paid'].includes(b.status))
      case 'Cancelled':
        return BOOKINGS.filter((b) => ['cancelled', 'expired', 'refunded'].includes(b.status))
      default:
        return BOOKINGS
    }
  }

  const filteredBookings = filterBookings()

  const tabs: ('All' | 'Active' | 'Completed' | 'Cancelled')[] = [
    'All',
    'Active',
    'Completed',
    'Cancelled',
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B35] tracking-tight">
            My Bookings
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Track current progress and view past service history &amp; receipts
          </p>
        </div>

        <Link
          href="/services"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#E9A34A] text-[#173B35] text-xs font-black hover:bg-[#fab563] transition-colors shadow-md"
        >
          <Plus size={16} />
          <span>New Booking</span>
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
        {tabs.map((tab) => {
          const isSelected = activeTab === tab
          const count =
            tab === 'All'
              ? BOOKINGS.length
              : tab === 'Active'
              ? BOOKINGS.filter((b) =>
                  ['requested', 'searching', 'accepted', 'worker_arriving', 'in_progress'].includes(b.status)
                ).length
              : tab === 'Completed'
              ? BOOKINGS.filter((b) => ['completed', 'paid'].includes(b.status)).length
              : BOOKINGS.filter((b) => ['cancelled', 'expired', 'refunded'].includes(b.status)).length

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all relative ${
                isSelected
                  ? 'bg-[#173B35] text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-white'
              }`}
            >
              <span>{tab}</span>
              <span
                className={`ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Bookings List */}
      {filteredBookings.length > 0 ? (
        <div className="space-y-4">
          {filteredBookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-[#173B35]/5 text-[#173B35] flex items-center justify-center mx-auto">
            <Clock size={32} />
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-900">No {activeTab.toLowerCase()} bookings found</h3>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
              You do not have any {activeTab.toLowerCase()} bookings at this time. Book a verified professional in less than 2 minutes!
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#173B35] text-white text-xs font-bold hover:bg-[#1f4d44] transition-colors"
          >
            <span>Explore Services</span>
          </Link>
        </div>
      )}
    </div>
  )
}

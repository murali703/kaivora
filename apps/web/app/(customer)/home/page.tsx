'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MapPin, Search, ChevronRight, Clock, Star, Phone, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react'
import { SERVICE_CATEGORIES, BOOKINGS, WORKERS, DEMO_USER } from '@/lib/mock-data'
import { ServiceIcon } from '@/components/ui/ServiceIcon'
import { BookingCard } from '@/components/booking/BookingCard'
import { WorkerCard } from '@/components/worker/WorkerCard'
import { WorkerAvatar } from '@/components/ui/WorkerAvatar'
import { Badge } from '@/components/ui/Badge'
import { formatCurrency } from '@/lib/utils'

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')

  const activeBooking = BOOKINGS.find((b) => b.id === 'bkg-02') || BOOKINGS[1]
  const recentBookings = BOOKINGS.filter((b) => b.id !== activeBooking?.id).slice(0, 2)
  const recommendedWorkers = WORKERS.slice(0, 3)

  const filteredCategories = searchQuery.trim()
    ? SERVICE_CATEGORIES.filter((cat) =>
        cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cat.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : SERVICE_CATEGORIES

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* 1. Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#173B35]/10 text-[#173B35] text-xs font-semibold mb-2">
            <MapPin size={13} className="text-[#E9A34A]" />
            <span>{DEMO_USER.savedAddresses[0]?.area || 'RS Puram'}, Coimbatore</span>
            <span className="text-gray-400">▾</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B35] tracking-tight">
            Good morning, {DEMO_USER.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            What assistance do you need at home today?
          </p>
        </div>

        {/* Quick Guarantee Badge */}
        <div className="hidden lg:flex items-center gap-3 bg-white p-3 rounded-2xl border border-gray-100 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-[#173B35]/10 flex items-center justify-center text-[#173B35]">
            <ShieldCheck size={22} className="text-[#173B35]" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#173B35]">KAIVORA Verified Guarantee</p>
            <p className="text-xs text-gray-400">Background checked & insured pros</p>
          </div>
        </div>
      </div>

      {/* 2. Orange Banner Card: Search & Quick Pitch */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#E9A34A] via-[#E4983E] to-[#D6882C] text-[#173B35] p-6 sm:p-8 shadow-xl shadow-[#E9A34A]/20">
        <div className="absolute top-0 right-0 -mt-6 -mr-6 w-48 h-48 rounded-full bg-white/10 blur-xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/30 backdrop-blur-md text-[#173B35] text-xs font-bold mb-3">
            <Sparkles size={13} />
            <span>Instant Dispatch in &lt; 15 mins</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#173B35] leading-tight mb-2">
            What service do you need today?
          </h2>
          <p className="text-sm text-[#173B35]/80 font-medium mb-6">
            Connecting you directly with certified Coimbatore technicians without middleman markup.
          </p>

          {/* Search Box */}
          <div className="relative flex items-center">
            <Search className="absolute left-4 text-gray-400" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 'AC service', 'fan installation', 'leak fix'..."
              className="w-full pl-12 pr-28 py-3.5 bg-white rounded-2xl text-gray-900 text-sm shadow-md focus:outline-none focus:ring-2 focus:ring-[#173B35] placeholder:text-gray-400"
            />
            <Link
              href={searchQuery.trim() ? `/services?q=${encodeURIComponent(searchQuery)}` : '/services'}
              className="absolute right-2 px-4 py-2 bg-[#173B35] text-white rounded-xl text-xs font-bold hover:bg-[#1f4d44] transition-colors"
            >
              Search
            </Link>
          </div>

          {/* Popular tags */}
          <div className="flex flex-wrap items-center gap-2 mt-4 text-xs font-medium text-[#173B35]">
            <span className="font-semibold text-xs opacity-75">Popular:</span>
            {['AC Service', 'Fan Repair', 'Tap Leak', 'Home Deep Clean'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSearchQuery(tag)}
                className="px-2.5 py-1 rounded-lg bg-white/40 hover:bg-white/60 transition-colors text-xs font-medium"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Service Categories Grid (4x2 on mobile, 4x2 on desktop) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#173B35]">Explore Services</h2>
            <p className="text-xs text-gray-500">Pick a category to view specialized local experts</p>
          </div>
          <Link
            href="/services"
            className="text-xs font-semibold text-[#173B35] hover:text-[#E9A34A] inline-flex items-center gap-1 group transition-colors"
          >
            <span>View All (8)</span>
            <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          {filteredCategories.map((category) => (
            <Link
              key={category.id}
              href={`/services/${category.slug}`}
              className="group flex flex-col items-center p-3 sm:p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-[#173B35]/30 transition-all text-center"
            >
              <div
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mb-2.5 transition-transform group-hover:scale-105"
                style={{ backgroundColor: category.bgColor }}
              >
                <ServiceIcon icon={category.icon} size={24} color={category.color} />
              </div>
              <span className="text-xs font-semibold text-gray-900 group-hover:text-[#173B35] line-clamp-1">
                {category.name}
              </span>
              <span className="text-[10px] text-gray-400 mt-0.5">
                {category.serviceCount} services
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Active Booking Section */}
      {activeBooking && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <h2 className="text-lg font-bold text-[#173B35]">Active Booking in Progress</h2>
            </div>
            <Link
              href={`/bookings/${activeBooking.id}/track`}
              className="text-xs font-semibold text-[#E9A34A] hover:text-[#d48e36] inline-flex items-center gap-1"
            >
              Live Track 🛰️
            </Link>
          </div>

          <div className="bg-gradient-to-r from-emerald-950 via-[#173B35] to-[#122e29] text-white rounded-3xl p-5 sm:p-6 shadow-lg relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-8 translate-y-8">
              <Sparkles size={180} />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 relative z-10">
              <div className="flex items-start gap-4">
                <WorkerAvatar
                  name={activeBooking.worker?.name || 'Prakash T'}
                  avatar={activeBooking.worker?.avatar}
                  initials={activeBooking.worker?.initials || 'PT'}
                  size="lg"
                  isOnline={true}
                  className="border-2 border-[#E9A34A]"
                />
                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-xs bg-[#E9A34A] text-[#173B35] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      On The Way • ETA 12 min
                    </span>
                    <span className="text-xs text-white/60">#{activeBooking.bookingNumber}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {activeBooking.worker?.name} coming for {activeBooking.service.name}
                  </h3>
                  <p className="text-xs text-white/70 flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1">
                      <Clock size={12} className="text-[#E9A34A]" />
                      Arriving at ~10:12 AM
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={12} className="text-[#E9A34A]" />
                      {activeBooking.address.area}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 sm:self-center">
                <a
                  href={`tel:${activeBooking.worker?.phone || '+917654321098'}`}
                  className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-colors flex items-center justify-center"
                  title="Call Worker"
                >
                  <Phone size={18} />
                </a>
                <Link
                  href={`/bookings/${activeBooking.id}`}
                  className="px-5 py-3 rounded-2xl bg-[#E9A34A] text-[#173B35] text-xs font-black hover:bg-[#f2b059] transition-all shadow-md inline-flex items-center gap-1.5"
                >
                  <span>View Details</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. Recommended Pros Carousel / Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#173B35]">Recommended Professionals</h2>
            <p className="text-xs text-gray-500">Top-rated certified experts near RS Puram</p>
          </div>
          <Link
            href="/services"
            className="text-xs font-semibold text-[#173B35] hover:text-[#E9A34A] inline-flex items-center gap-1"
          >
            <span>See More</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommendedWorkers.map((worker) => (
            <WorkerCard key={worker.id} worker={worker} />
          ))}
        </div>
      </section>

      {/* 6. Recent Bookings Section */}
      {recentBookings.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-[#173B35]">Recent Bookings</h2>
              <p className="text-xs text-gray-500">Quickly reorder or view past invoices</p>
            </div>
            <Link
              href="/bookings"
              className="text-xs font-semibold text-[#173B35] hover:text-[#E9A34A] inline-flex items-center gap-1"
            >
              <span>View All Bookings</span>
              <ChevronRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentBookings.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

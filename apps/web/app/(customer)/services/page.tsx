'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MapPin, ArrowRight, Sparkles, Star, Search, ShieldCheck } from 'lucide-react'
import { SERVICE_CATEGORIES, SERVICES } from '@/lib/mock-data'
import { ServiceIcon } from '@/components/ui/ServiceIcon'
import { formatCurrency } from '@/lib/utils'

export default function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Popular' | 'New' | 'Nearby'>('All')
  const [searchQuery, setSearchQuery] = useState('')

  const getStartingPrice = (categoryId: string) => {
    const categoryServices = SERVICES.filter((s) => s.categoryId === categoryId)
    if (categoryServices.length === 0) return 299
    return Math.min(...categoryServices.map((s) => s.basePrice))
  }

  const filters = ['All', 'Popular', 'New', 'Nearby'] as const

  const filteredCategories = SERVICE_CATEGORIES.filter((category) => {
    const matchesSearch =
      category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.description.toLowerCase().includes(searchQuery.toLowerCase())

    if (!matchesSearch) return false

    if (activeFilter === 'Popular') {
      return ['cat-01', 'cat-02', 'cat-03', 'cat-07'].includes(category.id)
    }
    if (activeFilter === 'New') {
      return ['cat-05', 'cat-08'].includes(category.id)
    }
    if (activeFilter === 'Nearby') {
      return ['cat-01', 'cat-02', 'cat-03', 'cat-06'].includes(category.id)
    }
    return true
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          {/* Location Chip */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-gray-200 text-[#173B35] text-xs font-semibold shadow-sm mb-3 cursor-pointer hover:border-[#173B35] transition-colors">
            <MapPin size={13} className="text-[#E9A34A]" />
            <span>RS Puram, Coimbatore</span>
            <span className="text-gray-400">▾</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#173B35] tracking-tight">
            Our Services
          </h1>
          <p className="text-sm text-gray-500 mt-1 max-w-xl">
            Choose from Coimbatore&apos;s verified local home service specialists. Fast dispatch, fixed transparent pricing, and quality guaranteed.
          </p>
        </div>

        {/* Quick Search in services */}
        <div className="w-full md:w-72 relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search all services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#173B35] shadow-sm"
          />
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {filters.map((filter) => {
          const isSelected = activeFilter === filter
          return (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                isSelected
                  ? 'bg-[#173B35] text-white shadow-md shadow-[#173B35]/20'
                  : 'bg-white text-gray-600 hover:text-[#173B35] hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {filter === 'Popular' && '🔥 '}
              {filter === 'New' && '✨ '}
              {filter === 'Nearby' && '📍 '}
              {filter}
            </button>
          )
        })}
      </div>

      {/* 8 Service Category Cards: 2-col on mobile, 4-col on desktop */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {filteredCategories.map((category) => {
          const startingPrice = getStartingPrice(category.id)

          return (
            <Link
              key={category.id}
              href={`/services/${category.slug}`}
              className="group bg-white rounded-3xl border border-gray-100 p-5 shadow-sm hover:shadow-xl hover:border-[#173B35]/30 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Colored Icon Header */}
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm"
                    style={{ backgroundColor: category.bgColor }}
                  >
                    <ServiceIcon icon={category.icon} size={28} color={category.color} />
                  </div>
                  <span className="text-[11px] font-bold text-gray-400 bg-gray-50 px-2.5 py-1 rounded-full border border-gray-100">
                    {category.serviceCount} Options
                  </span>
                </div>

                {/* Name & Description */}
                <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-[#173B35] transition-colors mb-1.5">
                  {category.name}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-4">
                  {category.description}
                </p>
              </div>

              {/* Price & Arrow Footer */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between mt-auto">
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">
                    Starting
                  </span>
                  <span className="text-sm font-extrabold text-[#173B35]">
                    From {formatCurrency(startingPrice)}
                  </span>
                </div>

                <div className="w-8 h-8 rounded-full bg-[#173B35]/5 group-hover:bg-[#E9A34A] text-[#173B35] group-hover:text-[#173B35] flex items-center justify-center transition-all group-hover:translate-x-0.5">
                  <ArrowRight size={15} />
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {filteredCategories.length === 0 && (
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-100">
          <p className="text-gray-500 text-sm">No services matched your search filter.</p>
          <button
            onClick={() => {
              setActiveFilter('All')
              setSearchQuery('')
            }}
            className="mt-3 px-4 py-2 bg-[#173B35] text-white text-xs font-semibold rounded-xl"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Trust banner */}
      <div className="bg-[#173B35] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#E9A34A] flex items-center justify-center text-[#173B35] flex-shrink-0">
            <ShieldCheck size={28} />
          </div>
          <div>
            <h4 className="font-bold text-base sm:text-lg">Can&apos;t find what you are looking for?</h4>
            <p className="text-xs text-white/70">
              Request a custom home service inspection. Our master technicians will evaluate and provide a free quote.
            </p>
          </div>
        </div>
        <Link
          href="/book/instant"
          className="px-6 py-3 bg-[#E9A34A] text-[#173B35] text-xs font-black rounded-xl hover:bg-[#f5b35e] transition-colors whitespace-nowrap shadow-md"
        >
          Request Custom Booking
        </Link>
      </div>
    </div>
  )
}

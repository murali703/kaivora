'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Search,
  ArrowLeft,
  X,
  History,
  TrendingUp,
  Briefcase,
  ChevronRight,
  Sparkles,
  Zap,
  Droplets,
  Wind,
  Hammer,
  PaintBucket,
  Tv,
  Brush,
  Gauge,
  Clock
} from 'lucide-react'
import { SERVICE_CATEGORIES, SERVICES, WORKERS } from '@/lib/mock-data'
import { WorkerCard } from '@/components/worker/WorkerCard'

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  electrician: <Zap size={16} className="text-amber-500" />,
  plumber: <Droplets size={16} className="text-blue-500" />,
  'ac-technician': <Wind size={16} className="text-cyan-500" />,
  carpenter: <Hammer size={16} className="text-amber-800" />,
  painter: <PaintBucket size={16} className="text-purple-500" />,
  'appliance-repair': <Tv size={16} className="text-pink-500" />,
  cleaning: <Sparkles size={16} className="text-emerald-500" />,
  'ro-technician': <Gauge size={16} className="text-sky-500" />,
}

// Enhance mock workers list to ensure 2 workers for 'electrician'
const ALL_SEARCH_WORKERS = [
  ...WORKERS,
  {
    id: 'wkr-06',
    name: 'Senthil Nathan',
    phone: '+91 94432 18890',
    avatar: null,
    initials: 'SN',
    bio: 'Licensed electrical contractor with 9 years experience in residential wiring & circuit breakers in Coimbatore.',
    experience: 9,
    skills: [
      { serviceId: 'svc-01', serviceName: 'Fan Installation', categoryName: 'Electrician', isVerified: true },
      { serviceId: 'svc-03', serviceName: 'Full Home Wiring', categoryName: 'Electrician', isVerified: true },
    ],
    serviceAreas: ['Saibaba Colony', 'R.S. Puram', 'Gandhipuram'],
    rating: 4.9,
    totalReviews: 114,
    totalCompletedJobs: 280,
    verificationStatus: 'approved',
    isOnline: true,
    distanceKm: 2.1,
    joinedAt: '2022-01-10',
  },
]

export default function SearchPage() {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')

  const recentSearches = ['AC Service', 'Plumber', 'Fan Installation']

  useEffect(() => {
    // Auto focus the input on mount
    inputRef.current?.focus()
  }, [])

  const handleSelectRecent = (term: string) => {
    setQuery(term)
  }

  const handleClear = () => {
    setQuery('')
    inputRef.current?.focus()
  }

  const normalizedQuery = query.trim().toLowerCase()

  // Filter Categories
  const matchingCategories = SERVICE_CATEGORIES.filter(cat =>
    cat.name.toLowerCase().includes(normalizedQuery) ||
    cat.description.toLowerCase().includes(normalizedQuery)
  )

  // Filter Services
  const matchingServices = SERVICES.filter(svc => {
    const category = SERVICE_CATEGORIES.find(c => c.id === svc.categoryId)
    return (
      svc.name.toLowerCase().includes(normalizedQuery) ||
      (category && category.name.toLowerCase().includes(normalizedQuery))
    )
  })

  // Filter Workers (search by name or skill category)
  const matchingWorkers = ALL_SEARCH_WORKERS.filter(w => {
    const matchesName = w.name.toLowerCase().includes(normalizedQuery)
    const matchesSkill = w.skills.some(
      s =>
        s.categoryName.toLowerCase().includes(normalizedQuery) ||
        s.serviceName.toLowerCase().includes(normalizedQuery)
    )
    return matchesName || matchesSkill
  })

  const hasResults =
    matchingCategories.length > 0 ||
    matchingServices.length > 0 ||
    matchingWorkers.length > 0

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Search Bar with Back Button */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => router.back()}
          className="w-11 h-11 rounded-2xl bg-white border border-gray-200/80 flex items-center justify-center text-gray-700 hover:text-[#173B35] transition-all shadow-sm flex-shrink-0"
          aria-label="Go back"
        >
          <ArrowLeft size={19} />
        </button>

        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search 'Electrician', 'Plumber', 'AC'..."
            className="w-full pl-11 pr-11 py-3.5 bg-white border border-gray-200/90 rounded-2xl text-sm font-medium text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:border-transparent shadow-sm transition-all"
          />
          {query && (
            <button
              onClick={handleClear}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* When no query is entered: Recent searches & Popular Categories */}
      {!normalizedQuery ? (
        <div className="space-y-7">
          {/* Recent Searches */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <History size={15} className="text-gray-400" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Recent Searches
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map(term => (
                <button
                  key={term}
                  onClick={() => handleSelectRecent(term)}
                  className="px-4 py-2 bg-white hover:bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-700 flex items-center gap-1.5 transition-all shadow-sm hover:border-[#173B35]/30 active:scale-95"
                >
                  <Search size={12} className="text-gray-400" />
                  {term}
                </button>
              ))}
            </div>
          </div>

          {/* Popular Categories (8 category chips) */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={15} className="text-[#E9A34A]" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Popular Categories
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {SERVICE_CATEGORIES.map(category => (
                <button
                  key={category.id}
                  onClick={() => setQuery(category.name)}
                  className="p-3 bg-white hover:bg-[#F4F5F2] border border-gray-100 rounded-2xl flex items-center gap-2.5 text-left transition-all shadow-sm hover:border-[#173B35]/20 hover:shadow-md group"
                >
                  <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    {CATEGORY_ICONS[category.slug] || <Briefcase size={16} className="text-[#173B35]" />}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-gray-800 truncate group-hover:text-[#173B35]">
                      {category.name}
                    </p>
                    <span className="text-[10px] text-gray-400">
                      {category.serviceCount} services
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Search Results Section */
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>
              Showing results for <strong className="text-gray-900">"{query}"</strong>
            </span>
            <button
              onClick={handleClear}
              className="text-[#173B35] font-semibold hover:underline"
            >
              Clear
            </button>
          </div>

          {!hasResults ? (
            <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center shadow-sm">
              <div className="w-14 h-14 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center mx-auto mb-3">
                <Search size={24} />
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-1">No services found</h3>
              <p className="text-xs text-gray-500 max-w-xs mx-auto mb-4">
                We couldn't find anything matching "{query}". Try checking the spelling or browse categories.
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {recentSearches.map(term => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium text-gray-700"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Category Match (e.g. Electrician) */}
              {matchingCategories.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5">
                    Category
                  </h3>
                  <div className="grid grid-cols-1 gap-2.5">
                    {matchingCategories.map(cat => (
                      <Link
                        key={cat.id}
                        href={`/services?category=${cat.slug}`}
                        className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between hover:border-[#173B35]/30 hover:shadow-md transition-all group"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="w-11 h-11 rounded-2xl bg-[#173B35]/10 flex items-center justify-center">
                            {CATEGORY_ICONS[cat.slug] || <Briefcase size={20} className="text-[#173B35]" />}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-gray-900 group-hover:text-[#173B35]">
                              {cat.name}
                            </h4>
                            <p className="text-xs text-gray-500">{cat.description}</p>
                          </div>
                        </div>
                        <ChevronRight size={18} className="text-gray-400 group-hover:text-[#173B35] group-hover:translate-x-0.5 transition-all" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Services Match (e.g. Fan Installation, Switch Board, etc.) */}
              {matchingServices.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5">
                    Available Services ({matchingServices.length})
                  </h3>
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-100 overflow-hidden">
                    {matchingServices.slice(0, 4).map(service => (
                      <div
                        key={service.id}
                        className="p-4 flex items-center justify-between hover:bg-[#F4F5F2]/40 transition-colors"
                      >
                        <div>
                          <h4 className="text-sm font-bold text-gray-900">{service.name}</h4>
                          <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5">
                            <span className="flex items-center gap-1">
                              <Clock size={11} />
                              {service.estimatedDuration} mins
                            </span>
                            <span>•</span>
                            <span className="font-semibold text-emerald-700">
                              ₹{service.basePrice}
                              {service.priceUnit === 'quote' ? ' onwards' : ' fixed'}
                            </span>
                          </div>
                        </div>
                        <Link
                          href={`/book/scheduled?service=${service.id}`}
                          className="px-3.5 py-1.5 bg-[#173B35] hover:bg-[#205249] text-white text-xs font-semibold rounded-xl transition-colors shadow-sm"
                        >
                          Book Now
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Worker Results Match (2 worker cards matching 'electrician') */}
              {matchingWorkers.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      Available Professionals ({matchingWorkers.length})
                    </h3>
                    <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      Verified nearby
                    </span>
                  </div>
                  <div className="space-y-3">
                    {matchingWorkers.slice(0, 2).map(worker => (
                      <WorkerCard key={worker.id} worker={worker} />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}

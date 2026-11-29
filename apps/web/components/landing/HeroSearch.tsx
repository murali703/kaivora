'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Search, MapPin, ArrowRight, ChevronDown } from 'lucide-react'

const POPULAR_TAGS = [
  { label: 'Electrician', href: '/services?category=electrician' },
  { label: 'AC Service', href: '/services?category=ac_technician' },
  { label: 'Plumbing', href: '/services?category=plumber' },
  { label: 'Deep Cleaning', href: '/services?category=cleaning' },
  { label: 'RO Service', href: '/services?category=ro_technician' },
]

export function HeroSearch() {
  const [query, setQuery] = useState('')
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/services?search=${encodeURIComponent(query.trim())}`)
    } else {
      router.push('/services')
    }
  }

  return (
    <div className="w-full max-w-2xl">
      <form
        onSubmit={handleSearch}
        className="bg-white p-2 sm:p-2.5 rounded-2xl shadow-2xl shadow-black/25 border border-white/20 flex flex-col sm:flex-row items-center gap-2"
      >
        {/* Location selector */}
        <div className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-700 bg-gray-100/90 rounded-xl w-full sm:w-auto shrink-0 border border-gray-200">
          <MapPin size={14} className="text-[#E9A34A]" />
          <span>Coimbatore</span>
          <ChevronDown size={13} className="text-gray-400" />
        </div>

        {/* Input */}
        <div className="relative flex-1 w-full">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 'AC service', 'Fan repair', 'Plumber'..."
            className="w-full pl-10 pr-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 bg-transparent focus:outline-none"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-bold bg-[#E9A34A] text-[#173B35] hover:bg-[#efa74c] transition-all flex items-center justify-center gap-2 shadow-md shadow-[#E9A34A]/20 shrink-0 cursor-pointer"
        >
          <span>Find Services</span>
          <ArrowRight size={15} />
        </button>
      </form>

      {/* Quick Search Chips */}
      <div className="flex flex-wrap items-center gap-2 mt-3 pt-1 text-xs">
        <span className="text-white/60 font-medium">Popular in Coimbatore:</span>
        {POPULAR_TAGS.map((tag) => (
          <Link
            key={tag.label}
            href={tag.href}
            className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white/90 hover:text-white transition-colors border border-white/10 backdrop-blur-sm"
          >
            {tag.label}
          </Link>
        ))}
      </div>
    </div>
  )
}

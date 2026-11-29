'use client'

import { useState, useEffect } from 'react'
import { Sparkles, Star, MapPin, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react'

interface BookingNotice {
  id: string
  service: string
  location: string
  worker: string
  rating: number
  jobs: number
  status: string
  eta: string
  timeAgo: string
}

const LIVE_BOOKINGS: BookingNotice[] = [
  {
    id: '1',
    service: 'AC Jet Cleaning & Gas Refill',
    location: 'DB Road, RS Puram',
    worker: 'Senthil Kumar',
    rating: 4.9,
    jobs: 1420,
    status: 'Technician on the way',
    eta: 'Arriving in 14 mins',
    timeAgo: 'Just now',
  },
  {
    id: '2',
    service: 'Emergency MCB & Switchboard Fix',
    location: 'Avinashi Rd, Peelamedu',
    worker: 'Murugesan R.',
    rating: 4.85,
    jobs: 980,
    status: 'Arrived at doorstep',
    eta: 'Service starting',
    timeAgo: '2m ago',
  },
  {
    id: '3',
    service: 'Full Home Deep Sanitization',
    location: 'NSR Road, Saibaba Colony',
    worker: 'Karthika & Team',
    rating: 5.0,
    jobs: 630,
    status: 'Booking accepted',
    eta: 'Scheduled 11:30 AM',
    timeAgo: '4m ago',
  },
  {
    id: '4',
    service: 'RO Membrane & Filter Replacement',
    location: 'Saravanampatti IT Corridor',
    worker: 'Praveen Chandran',
    rating: 4.9,
    jobs: 850,
    status: 'Technician assigned',
    eta: 'Arriving in 22 mins',
    timeAgo: '1m ago',
  },
]

export function LiveBookingCard() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % LIVE_BOOKINGS.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  const current = LIVE_BOOKINGS[index]

  return (
    <div className="relative animate-float transition-all duration-500">
      {/* Ambient glow behind card */}
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#E9A34A]/30 to-emerald-400/20 blur-xl opacity-75 -z-10" />

      <div className="bg-white/95 backdrop-blur-md rounded-2xl p-5 border border-white/40 shadow-2xl shadow-black/25 text-gray-900 max-w-sm sm:max-w-md w-full">
        {/* Header pill */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
              <Sparkles size={11} className="text-emerald-600" />
              Live Coimbatore Booking
            </span>
          </div>
          <span className="text-[11px] text-gray-400 font-medium">{current.timeAgo}</span>
        </div>

        {/* Service Details */}
        <div className="pt-3 pb-2">
          <h4 className="text-base font-bold text-[#173B35] leading-snug tracking-tight">
            {current.service}
          </h4>
          <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1">
            <MapPin size={13} className="text-[#E9A34A] shrink-0" />
            <span className="font-medium text-gray-700">{current.location}</span>
          </div>
        </div>

        {/* Worker & Status info */}
        <div className="mt-2.5 pt-2.5 bg-gray-50/80 rounded-xl p-3 flex items-center justify-between gap-3 border border-gray-100">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#173B35] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-inner">
              {current.worker.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-xs font-bold text-gray-900 truncate">
                  {current.worker}
                </span>
                <ShieldCheck size={13} className="text-emerald-600 shrink-0" />
              </div>
              <div className="flex items-center gap-1 text-[11px] text-gray-500">
                <span className="flex items-center text-amber-500 font-bold">
                  <Star size={11} className="fill-amber-400 text-amber-400 mr-0.5" />
                  {current.rating}
                </span>
                <span>•</span>
                <span>{current.jobs}+ jobs</span>
              </div>
            </div>
          </div>

          <div className="text-right shrink-0">
            <span className="inline-block px-2 py-1 rounded-md text-[11px] font-bold bg-[#E9A34A]/15 text-[#173B35] border border-[#E9A34A]/30">
              {current.eta}
            </span>
            <div className="text-[10px] text-gray-500 mt-0.5 flex items-center justify-end gap-1">
              <CheckCircle2 size={10} className="text-emerald-500" />
              Verified Pro
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

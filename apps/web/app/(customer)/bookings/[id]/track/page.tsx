'use client'

import { Suspense, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import {
  ArrowLeft,
  Phone,
  MessageCircle,
  Navigation,
  MapPin,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Radio,
} from 'lucide-react'
import { BOOKINGS } from '@/lib/mock-data'
import { WorkerAvatar } from '@/components/ui/WorkerAvatar'
import { StarRating } from '@/components/ui/StarRating'
import { LoadingSkeleton } from '@/components/ui/StateFeedback'
import { apiClient } from '@/lib/api'

export default function LiveTrackingPage() {
  return (
    <Suspense fallback={<div className="p-6 max-w-2xl mx-auto"><LoadingSkeleton rows={4} /></div>}>
      <LiveTrackingPageContent />
    </Suspense>
  )
}

function LiveTrackingPageContent({
  params,
}: {
  params?: Promise<{ id: string }>
}) {
  const routeParams = useParams()
  const router = useRouter()
  const bookingId = (routeParams?.id as string) || 'bkg-02'
  const [liveEtaMins, setLiveEtaMins] = useState<number>(12)
  const [liveStatus, setLiveStatus] = useState<string>('worker_arriving')

  useEffect(() => {
    apiClient.integrations
      .estimateRoute('Gandhipuram', 'RS Puram')
      .then((res) => setLiveEtaMins(res.eta_minutes))
      .catch(() => {})

    const disconnect = apiClient.connectBookingSocket(bookingId, (event) => {
      if (event.status) {
        setLiveStatus(event.status)
      }
    })
    return disconnect
  }, [bookingId])

  const booking = useMemo(() => {
    return BOOKINGS.find((b) => b.id === bookingId) || BOOKINGS[1]
  }, [bookingId])

  const worker = booking.worker || {
    id: 'wkr-03',
    name: 'Prakash T',
    phone: '+91 76543 21098',
    avatar: null,
    initials: 'PT',
    rating: 4.9,
    totalCompletedJobs: 445,
    isOnline: true,
  }

  const steps = [
    { label: 'Accepted', completed: true, current: false },
    { label: 'Worker Arriving', completed: false, current: true },
    { label: 'In Progress', completed: false, current: false },
    { label: 'Completed', completed: false, current: false },
  ]

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden bg-slate-950">
      {/* 1. Map Placeholder (Green Gradient + Simulated Road Canvas) */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#173B35] via-[#102a26] to-[#0a1815]">
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Simulated Route Polyline SVG */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M 180 180 Q 280 240, 360 320 T 520 420"
            fill="none"
            stroke="#E9A34A"
            strokeWidth="5"
            strokeDasharray="8 6"
            className="animate-pulse"
          />
        </svg>

        {/* Worker Point on Map */}
        <div className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="relative">
            <span className="animate-ping absolute inline-flex h-12 w-12 rounded-full bg-[#E9A34A] opacity-75"></span>
            <div className="relative w-12 h-12 rounded-full bg-[#E9A34A] text-[#173B35] flex items-center justify-center shadow-xl border-2 border-white">
              <Navigation size={22} className="rotate-45" />
            </div>
          </div>
          <div className="mt-2 px-3 py-1 bg-black/80 backdrop-blur-md rounded-full text-white text-[11px] font-bold border border-white/20 whitespace-nowrap shadow-lg">
            {worker.name} • {liveEtaMins} min ({liveStatus.replace('_', ' ')})
          </div>
        </div>

        {/* Destination Point (RS Puram) */}
        <div className="absolute top-2/3 right-1/4 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="relative w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-xl border-2 border-white">
            <MapPin size={20} />
          </div>
          <div className="mt-2 px-3 py-1 bg-black/80 backdrop-blur-md rounded-full text-white text-[11px] font-bold border border-white/20 whitespace-nowrap shadow-lg">
            Your Location (RS Puram)
          </div>
        </div>

        {/* Live Indicator overlay pill */}
        <div className="absolute top-4 right-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-emerald-400 border border-emerald-500/30 text-xs font-bold shadow-lg">
          <Radio size={14} className="animate-pulse text-emerald-400" />
          <span>LIVE GPS TRACKING</span>
        </div>
      </div>

      {/* Floating Top Nav */}
      <div className="relative z-10 p-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/90 backdrop-blur-md text-gray-900 text-xs font-bold shadow-lg hover:bg-white transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} />
          <span>Back to Booking</span>
        </button>
      </div>

      {/* 2. Bottom Sheet with Worker Info & Progress */}
      <div className="relative z-10 max-w-2xl mx-auto w-full p-4 sm:p-6">
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/40 space-y-5">
          {/* Top ETA Bar */}
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Worker On The Way</span>
            </div>

            <div className="text-right">
              <span className="text-xs text-gray-400 uppercase font-bold tracking-wider block">
                Estimated Arrival
              </span>
              <span className="text-lg font-black text-[#173B35]">12 min away</span>
            </div>
          </div>

          {/* Worker Info Card */}
          <div className="flex items-center justify-between gap-4 py-2 border-y border-gray-100">
            <div className="flex items-center gap-3">
              <WorkerAvatar
                name={worker.name}
                avatar={worker.avatar}
                initials={worker.initials}
                size="lg"
                isOnline={true}
              />
              <div>
                <h3 className="font-bold text-gray-900 text-base">{worker.name}</h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <StarRating rating={worker.rating} size="sm" showValue />
                  <span className="text-xs text-gray-400">
                    • {booking.service?.name || 'Home Service'}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex items-center gap-2">
              <a
                href={`tel:${worker.phone}`}
                className="w-10 h-10 rounded-2xl bg-[#173B35] text-white flex items-center justify-center hover:bg-[#1f4d44] transition-colors shadow-md"
                title="Call Worker"
              >
                <Phone size={18} />
              </a>
              <button
                type="button"
                onClick={() => alert(`Opening live chat with ${worker.name}`)}
                className="w-10 h-10 rounded-2xl bg-[#E9A34A] text-[#173B35] flex items-center justify-center hover:bg-[#fab563] transition-colors shadow-md cursor-pointer"
                title="Chat with Worker"
              >
                <MessageCircle size={18} />
              </button>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Trip Milestones
            </p>
            <div className="grid grid-cols-4 gap-2 text-center">
              {steps.map((step, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="w-full flex items-center justify-center mb-1.5">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        step.completed
                          ? 'bg-[#173B35] text-white'
                          : step.current
                          ? 'bg-[#E9A34A] text-[#173B35] ring-4 ring-[#E9A34A]/20'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      {step.completed ? '✓' : idx + 1}
                    </div>
                  </div>
                  <span
                    className={`text-[10px] leading-tight font-bold ${
                      step.current
                        ? 'text-[#173B35]'
                        : step.completed
                        ? 'text-gray-800'
                        : 'text-gray-400'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

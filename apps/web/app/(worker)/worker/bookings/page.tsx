'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Clock,
  MapPin,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Filter,
  Check,
  X,
  AlertTriangle,
  ChevronRight,
  Star,
  Receipt,
  RotateCcw,
} from 'lucide-react'

interface RequestItem {
  id: string
  bookingNumber: string
  customerName: string
  service: string
  category: string
  area: string
  distance: string
  estimatedDuration: string
  totalPrice: number
  workerEarning: number
  scheduledType: 'instant' | 'scheduled'
  scheduledTime?: string
  expiresInSeconds: number
}

interface CompletedItem {
  id: string
  bookingNumber: string
  customerName: string
  service: string
  completedDate: string
  duration: string
  area: string
  totalPrice: number
  workerEarning: number
  rating: number
  paymentMode: string
}

export default function WorkerBookingsPage() {
  const [activeTab, setActiveTab] = useState<'requests' | 'active' | 'completed' | 'all'>('requests')

  // Initial incoming requests
  const [newRequests, setNewRequests] = useState<RequestItem[]>([
    {
      id: 'req-01',
      bookingNumber: 'KAI-2024-001248',
      customerName: 'Karthik R.',
      service: 'Tap Leakage & Pipe Joint Fix',
      category: 'Plumber',
      area: 'RS Puram, West Sambandam Road',
      distance: '1.4 km',
      estimatedDuration: '45 mins',
      totalPrice: 499,
      workerEarning: 449,
      scheduledType: 'instant',
      expiresInSeconds: 165, // 2:45
    },
    {
      id: 'req-02',
      bookingNumber: 'KAI-2024-001249',
      customerName: 'Sangeetha M.',
      service: 'AC Jet Deep Service (Split 1.5T)',
      category: 'AC Technician',
      area: 'Saibaba Colony, NSR Road',
      distance: '2.8 km',
      estimatedDuration: '60 mins',
      totalPrice: 699,
      workerEarning: 629,
      scheduledType: 'scheduled',
      scheduledTime: 'Today, 3:30 PM',
      expiresInSeconds: 140, // 2:20
    },
  ])

  // Active bookings
  const [activeBookings, setActiveBookings] = useState([
    {
      id: 'bkg-01',
      bookingNumber: 'KAI-2024-001234',
      customerName: 'Arun P.',
      service: 'Fan Installation & Capacitor Check',
      category: 'Electrician',
      area: '42, Nehru Street, RS Puram',
      distance: '0.8 km',
      totalPrice: 349,
      workerEarning: 314,
      status: 'in_progress',
      startedAt: '10:30 AM',
    },
    {
      id: 'bkg-02',
      bookingNumber: 'KAI-2024-001235',
      customerName: 'Lakshmi K.',
      service: 'Switch Board Repair & Rewiring',
      category: 'Electrician',
      area: 'Cross Cut Road, Peelamedu',
      distance: '2.4 km',
      totalPrice: 199,
      workerEarning: 179,
      status: 'accepted',
      scheduledAt: 'Tomorrow, 10:00 AM',
    },
  ])

  // Completed history
  const [completedBookings] = useState<CompletedItem[]>([
    {
      id: 'bkg-09',
      bookingNumber: 'KAI-2024-001210',
      customerName: 'Priya V.',
      service: 'Double Fan Installation',
      completedDate: '20 Nov 2024, 11:30 AM',
      duration: '40 mins',
      area: 'RS Puram',
      totalPrice: 598,
      workerEarning: 538,
      rating: 5,
      paymentMode: 'UPI (Paid)',
    },
    {
      id: 'bkg-08',
      bookingNumber: 'KAI-2024-001198',
      customerName: 'Suresh B.',
      service: 'MCB Tripping & Switchboard Fix',
      completedDate: '18 Nov 2024, 10:45 AM',
      duration: '50 mins',
      area: 'Saibaba Colony',
      totalPrice: 399,
      workerEarning: 359,
      rating: 5,
      paymentMode: 'Cash Collected',
    },
    {
      id: 'bkg-07',
      bookingNumber: 'KAI-2024-001156',
      customerName: 'Manojkumar T.',
      service: 'Living Room Chandelier & Light Fitting',
      completedDate: '16 Nov 2024, 4:15 PM',
      duration: '75 mins',
      area: 'Gandhipuram',
      totalPrice: 649,
      workerEarning: 584,
      rating: 4,
      paymentMode: 'UPI (Paid)',
    },
    {
      id: 'bkg-06',
      bookingNumber: 'KAI-2024-001120',
      customerName: 'Revathi S.',
      service: 'Kitchen Exhaust Fan Replacement',
      completedDate: '14 Nov 2024, 2:30 PM',
      duration: '35 mins',
      area: 'Peelamedu',
      totalPrice: 299,
      workerEarning: 269,
      rating: 5,
      paymentMode: 'UPI (Paid)',
    },
  ])

  const [notificationMsg, setNotificationMsg] = useState<string | null>(null)

  // Countdown timer for incoming requests
  useEffect(() => {
    const interval = setInterval(() => {
      setNewRequests((prev) =>
        prev
          .map((req) => ({
            ...req,
            expiresInSeconds: Math.max(0, req.expiresInSeconds - 1),
          }))
          .filter((req) => req.expiresInSeconds > 0)
      )
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  const handleAccept = (req: RequestItem) => {
    // Move to active bookings
    setActiveBookings((prev) => [
      {
        id: req.id,
        bookingNumber: req.bookingNumber,
        customerName: req.customerName,
        service: req.service,
        category: req.category,
        area: req.area,
        distance: req.distance,
        totalPrice: req.totalPrice,
        workerEarning: req.workerEarning,
        status: 'accepted',
        startedAt: 'Just Now',
      },
      ...prev,
    ])

    // Remove from newRequests
    setNewRequests((prev) => prev.filter((r) => r.id !== req.id))
    setNotificationMsg(`Job accepted! Added to Active Bookings.`)
    setTimeout(() => setNotificationMsg(null), 4000)
    setActiveTab('active')
  }

  const handleDecline = (id: string) => {
    setNewRequests((prev) => prev.filter((r) => r.id !== id))
    setNotificationMsg('Request declined. Finding another nearby partner.')
    setTimeout(() => setNotificationMsg(null), 3000)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-gray-900 tracking-tight">
            Bookings & Requests
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Manage your incoming assignments and completed jobs
          </p>
        </div>
        <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-gray-200 text-xs text-gray-600 font-medium shadow-sm">
          <MapPin size={13} className="text-[#173B35]" />
          <span>Coimbatore Core</span>
        </div>
      </div>

      {/* Toast Notification */}
      {notificationMsg && (
        <div className="bg-[#173B35] text-white px-4 py-3 rounded-2xl text-xs flex items-center justify-between shadow-lg animate-in fade-in slide-in-from-top duration-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-[#E9A34A]" />
            <span>{notificationMsg}</span>
          </div>
          <button
            onClick={() => setNotificationMsg(null)}
            className="text-gray-300 hover:text-white"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Tab Bar */}
      <div className="bg-white p-1 rounded-2xl border border-gray-200/80 shadow-sm flex items-center gap-1 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab('requests')}
          className={`flex-1 min-w-[110px] py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
            activeTab === 'requests'
              ? 'bg-[#173B35] text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <span>New Requests</span>
          {newRequests.length > 0 && (
            <span
              className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                activeTab === 'requests'
                  ? 'bg-[#E9A34A] text-white'
                  : 'bg-amber-100 text-[#B46D08]'
              }`}
            >
              {newRequests.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('active')}
          className={`flex-1 min-w-[80px] py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
            activeTab === 'active'
              ? 'bg-[#173B35] text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <span>Active</span>
          <span
            className={`px-1.5 py-0.2 rounded-full text-[10px] ${
              activeTab === 'active'
                ? 'bg-white/20 text-white'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            {activeBookings.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('completed')}
          className={`flex-1 min-w-[90px] py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 ${
            activeTab === 'completed'
              ? 'bg-[#173B35] text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <span>Completed</span>
          <span
            className={`px-1.5 py-0.2 rounded-full text-[10px] ${
              activeTab === 'completed'
                ? 'bg-white/20 text-white'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            {completedBookings.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('all')}
          className={`flex-1 min-w-[65px] py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center ${
            activeTab === 'all'
              ? 'bg-[#173B35] text-white shadow-sm'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
        >
          <span>All</span>
        </button>
      </div>

      {/* TAB CONTENT 1: NEW REQUESTS */}
      {activeTab === 'requests' && (
        <div className="space-y-4">
          {newRequests.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 text-center border border-gray-100 shadow-sm space-y-3">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 size={30} />
              </div>
              <h3 className="font-bold text-gray-900 text-base">
                All Caught Up!
              </h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                No pending requests right now. Keep your status online to receive alerts as soon as a customer books in your Coimbatore zone.
              </p>
              <button
                onClick={() => {
                  setNewRequests([
                    {
                      id: `req-${Date.now()}`,
                      bookingNumber: 'KAI-2024-001255',
                      customerName: 'Vignesh P.',
                      service: 'Ceiling Fan Regulator Replacement',
                      category: 'Electrician',
                      area: 'RS Puram, Diwan Bahadur Road',
                      distance: '1.2 km',
                      estimatedDuration: '30 mins',
                      totalPrice: 349,
                      workerEarning: 314,
                      scheduledType: 'instant',
                      expiresInSeconds: 180,
                    },
                  ])
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#173B35] hover:underline pt-2"
              >
                <RotateCcw size={13} />
                Simulate New Request
              </button>
            </div>
          ) : (
            newRequests.map((req) => (
              <div
                key={req.id}
                className="bg-white rounded-2xl p-5 border-2 border-[#E9A34A]/40 shadow-md space-y-4 relative overflow-hidden transition-all hover:shadow-lg"
              >
                {/* Header with Countdown */}
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#173B35]">
                      {req.scheduledType === 'instant'
                        ? '⚡ Instant Booking'
                        : '📅 Scheduled Booking'}
                    </span>
                  </div>

                  {/* Countdown Timer */}
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold">
                    <Clock size={13} className="text-[#E9A34A] animate-spin" />
                    <span>Expires in {formatTimer(req.expiresInSeconds)}</span>
                  </div>
                </div>

                {/* Customer & Service Info */}
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-base font-extrabold text-gray-900">
                      {req.service}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <span className="font-semibold text-gray-900">
                        {req.customerName}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-gray-500">
                        <MapPin size={12} className="text-[#173B35]" />
                        {req.area}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 pt-1 text-[11px] text-gray-500">
                      <span className="bg-gray-100 px-2 py-0.5 rounded-md font-medium">
                        {req.distance} away
                      </span>
                      <span className="bg-gray-100 px-2 py-0.5 rounded-md font-medium">
                        Est. {req.estimatedDuration}
                      </span>
                      {req.scheduledTime && (
                        <span className="bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md font-semibold">
                          {req.scheduledTime}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Earnings Callout */}
                  <div className="text-right flex-shrink-0 bg-emerald-50/70 border border-emerald-100 px-3.5 py-2 rounded-xl">
                    <span className="block text-[10px] text-emerald-800 font-bold uppercase tracking-wider">
                      Your Earning
                    </span>
                    <span className="text-xl font-black text-[#173B35]">
                      ₹{req.workerEarning}
                    </span>
                    <span className="block text-[10px] text-gray-400 line-through">
                      Total: ₹{req.totalPrice}
                    </span>
                  </div>
                </div>

                {/* Accept and Decline Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    onClick={() => handleDecline(req.id)}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold transition"
                  >
                    <X size={15} />
                    Decline
                  </button>

                  <button
                    onClick={() => handleAccept(req)}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#173B35] hover:bg-[#122e2a] text-white text-xs font-bold transition shadow-sm"
                  >
                    <Check size={15} className="text-[#E9A34A]" />
                    Accept Job
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB CONTENT 2: ACTIVE */}
      {activeTab === 'active' && (
        <div className="space-y-4">
          {activeBookings.map((bkg) => (
            <div
              key={bkg.id}
              className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm space-y-3 hover:border-gray-300 transition"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-gray-500">
                  #{bkg.bookingNumber}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    bkg.status === 'in_progress'
                      ? 'bg-amber-100 text-amber-900'
                      : 'bg-emerald-100 text-emerald-900'
                  }`}
                >
                  {bkg.status === 'in_progress' ? 'In Progress' : 'Accepted'}
                </span>
              </div>

              <div>
                <h3 className="font-bold text-sm text-gray-900">{bkg.service}</h3>
                <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                  <MapPin size={12} className="text-[#173B35]" />
                  {bkg.customerName} • {bkg.area}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <div>
                  <span className="text-xs text-gray-400">Payout:</span>
                  <span className="ml-1 text-sm font-extrabold text-[#173B35]">
                    ₹{bkg.workerEarning}
                  </span>
                </div>
                <Link
                  href={`/worker/bookings/${bkg.id}`}
                  className="flex items-center gap-1 text-xs font-bold text-[#173B35] hover:text-[#122e2a] bg-gray-50 hover:bg-gray-100 px-3 py-1.5 rounded-xl transition"
                >
                  Manage Job <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB CONTENT 3: COMPLETED */}
      {activeTab === 'completed' && (
        <div className="space-y-3">
          {completedBookings.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-2.5 hover:border-gray-200 transition"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-gray-900">
                      {item.service}
                    </h3>
                    <div className="flex items-center text-amber-500 text-xs">
                      <Star size={12} fill="#E9A34A" className="text-[#E9A34A]" />
                      <span className="font-bold ml-0.5 text-gray-700">
                        {item.rating}.0
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {item.customerName} • {item.area}
                  </p>
                  <span className="text-[11px] text-gray-400 block mt-1">
                    {item.completedDate} • {item.duration}
                  </span>
                </div>

                <div className="text-right flex-shrink-0">
                  <span className="text-base font-black text-emerald-700 block">
                    +₹{item.workerEarning}
                  </span>
                  <span className="text-[10px] text-gray-400">
                    Total: ₹{item.totalPrice}
                  </span>
                  <span className="inline-block mt-0.5 text-[9px] font-semibold text-emerald-800 bg-emerald-50 px-1.5 py-0.2 rounded">
                    {item.paymentMode}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-50 text-[11px] text-gray-400">
                <span className="font-mono">#{item.bookingNumber}</span>
                <Link
                  href={`/worker/bookings/${item.id}`}
                  className="text-[#173B35] font-semibold flex items-center hover:underline"
                >
                  View Receipt <ChevronRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB CONTENT 4: ALL */}
      {activeTab === 'all' && (
        <div className="space-y-3">
          <div className="text-xs font-semibold text-gray-500 px-1">
            Showing all bookings ({newRequests.length + activeBookings.length + completedBookings.length})
          </div>

          {/* Active section */}
          {activeBookings.map((bkg) => (
            <div
              key={bkg.id}
              className="bg-white rounded-2xl p-4 border border-amber-200/80 shadow-sm flex items-center justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                  Active
                </span>
                <h3 className="font-bold text-sm text-gray-900 mt-1">{bkg.service}</h3>
                <p className="text-xs text-gray-500">{bkg.customerName} • {bkg.area}</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-[#173B35]">₹{bkg.workerEarning}</span>
                <Link
                  href={`/worker/bookings/${bkg.id}`}
                  className="block text-xs font-semibold text-[#173B35] hover:underline mt-1"
                >
                  Manage →
                </Link>
              </div>
            </div>
          ))}

          {/* Completed section */}
          {completedBookings.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  Completed
                </span>
                <h3 className="font-bold text-sm text-gray-900 mt-1">{item.service}</h3>
                <p className="text-xs text-gray-500">{item.completedDate}</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-emerald-700">+₹{item.workerEarning}</span>
                <span className="block text-[10px] text-gray-400">★ {item.rating}.0</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

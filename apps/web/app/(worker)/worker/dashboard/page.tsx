'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Bell,
  MapPin,
  Phone,
  Navigation,
  ChevronRight,
  Clock,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  CheckCircle2,
  Calendar,
  ShieldCheck,
  AlertCircle,
  X,
} from 'lucide-react'
import { WorkerAvatar } from '@/components/ui/WorkerAvatar'

export default function WorkerDashboardPage() {
  const [isOnline, setIsOnline] = useState(true)
  const [showNotifications, setShowNotifications] = useState(false)
  const [callingCustomer, setCallingCustomer] = useState(false)

  // Mini chart data for the past 7 days
  const weeklyEarnings = [
    { day: 'Mon', amount: 840, label: '₹840' },
    { day: 'Tue', amount: 590, label: '₹590' },
    { day: 'Wed', amount: 1200, label: '₹1,200' },
    { day: 'Thu', amount: 720, label: '₹720' },
    { day: 'Fri', amount: 950, label: '₹950' },
    { day: 'Sat', amount: 1450, label: '₹1,450' },
    { day: 'Sun', amount: 628, label: '₹628', isToday: true },
  ]
  const maxAmount = Math.max(...weeklyEarnings.map((d) => d.amount))

  const notifications = [
    {
      id: 1,
      title: 'New Service Request Nearby!',
      time: '2 mins ago',
      desc: 'Fan repair in Saibaba Colony (1.8 km)',
      unread: true,
    },
    {
      id: 2,
      title: 'Payment Credited',
      time: '1 hr ago',
      desc: '₹314 received for booking #KAI-2024-001234',
      unread: true,
    },
    {
      id: 3,
      title: 'Customer Left a 5★ Review',
      time: 'Yesterday',
      desc: '"Rajan did an exceptional wiring job!"',
      unread: false,
    },
  ]

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-6">
      {/* Top Bar */}
      <header className="flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3">
          <WorkerAvatar
            name="Rajan Kumar"
            initials="RK"
            size="md"
            isOnline={isOnline}
          />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-black tracking-widest text-[#173B35] uppercase">
                KAIVORA
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#E9A34A]/20 text-[#B46D08]">
                PARTNER
              </span>
            </div>
            <h1 className="text-base font-bold text-gray-900 leading-tight">
              Rajan Kumar
            </h1>
          </div>
        </div>

        {/* Right actions: notification bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            aria-label="View notifications"
            className="relative p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 transition"
          >
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#E9A34A] ring-2 ring-white" />
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <span className="font-semibold text-sm text-gray-900">
                  Notifications
                </span>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="divide-y divide-gray-50 mt-1 max-h-64 overflow-y-auto">
                {notifications.map((n) => (
                  <div key={n.id} className="py-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-gray-900">
                        {n.title}
                      </span>
                      {n.unread && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E9A34A]" />
                      )}
                    </div>
                    <p className="text-gray-500 mt-0.5">{n.desc}</p>
                    <span className="text-[10px] text-gray-400 mt-1 block">
                      {n.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* BIG Online/Offline Toggle */}
      <section
        className={`rounded-2xl p-4 transition-all duration-300 border ${
          isOnline
            ? 'bg-gradient-to-r from-emerald-900 via-[#173B35] to-[#1F4E46] text-white border-emerald-800 shadow-md shadow-emerald-950/10'
            : 'bg-white text-gray-700 border-gray-200 shadow-sm'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span
                className={`relative flex h-3.5 w-3.5 rounded-full ${
                  isOnline ? 'bg-emerald-400' : 'bg-gray-400'
                }`}
              >
                {isOnline && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                )}
              </span>
              <span className="font-bold text-sm tracking-wide uppercase">
                {isOnline ? 'You Are Online' : 'You Are Offline'}
              </span>
            </div>
            <p
              className={`text-xs ${
                isOnline ? 'text-emerald-100/90' : 'text-gray-500'
              }`}
            >
              {isOnline
                ? 'Ready to accept instant and scheduled bookings in Coimbatore'
                : 'Turn online to start receiving booking requests in your area'}
            </p>
          </div>

          <button
            onClick={() => setIsOnline(!isOnline)}
            role="switch"
            aria-checked={isOnline}
            className={`relative inline-flex h-10 w-20 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              isOnline ? 'bg-[#E9A34A]' : 'bg-gray-300'
            }`}
          >
            <span className="sr-only">Toggle Online Status</span>
            <span
              className={`pointer-events-none inline-block h-9 w-9 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out flex items-center justify-center font-bold text-[10px] ${
                isOnline
                  ? 'translate-x-10 text-[#173B35]'
                  : 'translate-x-0 text-gray-400'
              }`}
            >
              {isOnline ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>
      </section>

      {/* Today's Stats Row: 3 Cards */}
      <section className="grid grid-cols-3 gap-3">
        {/* Card 1: Today's Jobs */}
        <div className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-sm flex flex-col justify-between">
          <span className="text-xs font-medium text-gray-500">Today's Jobs</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-black text-[#173B35]">2</span>
            <span className="text-[11px] text-emerald-600 font-semibold">Done</span>
          </div>
          <span className="text-[10px] text-gray-400 mt-1 flex items-center gap-1">
            <CheckCircle2 size={11} className="text-emerald-500" /> 100% fulfill
          </span>
        </div>

        {/* Card 2: Today's Earnings */}
        <div className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-2 -bottom-2 w-10 h-10 bg-[#E9A34A]/10 rounded-full pointer-events-none" />
          <span className="text-xs font-medium text-gray-500">Today's Earned</span>
          <div className="mt-2 flex items-baseline gap-0.5">
            <span className="text-2xl font-black text-[#173B35]">₹628</span>
          </div>
          <span className="text-[10px] text-[#B46D08] font-semibold mt-1 flex items-center gap-1">
            <TrendingUp size={11} /> +14% vs avg
          </span>
        </div>

        {/* Card 3: Rating */}
        <div className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-sm flex flex-col justify-between">
          <span className="text-xs font-medium text-gray-500">Rating</span>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-black text-[#173B35]">4.8</span>
            <span className="text-amber-500 text-sm">★</span>
          </div>
          <span className="text-[10px] text-gray-400 mt-1">142 reviews</span>
        </div>
      </section>

      {/* Active Booking Section */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
            <h2 className="text-sm font-bold text-gray-900 tracking-tight">
              Active Booking
            </h2>
          </div>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
            In Progress
          </span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-amber-200/60 shadow-sm space-y-4">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-gray-900">
                  Fan Installation & Check
                </h3>
                <span className="text-xs font-medium text-gray-400">#KAI-001234</span>
              </div>
              <p className="text-xs text-gray-600 flex items-center gap-1">
                <MapPin size={13} className="text-gray-400" />
                Arun P. • 42, Nehru Street, RS Puram
              </p>
            </div>
            <div className="text-right">
              <span className="text-base font-extrabold text-[#173B35]">₹314</span>
              <span className="block text-[10px] text-gray-400">Worker Payout</span>
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-gray-50 text-xs text-gray-600 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-[#173B35]" />
              <span>Started 10:30 AM (In progress ~45m)</span>
            </div>
            <Link
              href="/worker/bookings/bkg-01"
              className="text-[#173B35] font-semibold text-xs flex items-center hover:underline"
            >
              Details <ChevronRight size={14} />
            </Link>
          </div>

          {/* Action buttons: Navigate & Call */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href="https://maps.google.com/?q=RS+Puram+Coimbatore"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#173B35] text-white text-xs font-semibold hover:bg-[#122e2a] transition shadow-sm"
            >
              <Navigation size={14} />
              Navigate
            </a>
            <button
              onClick={() => {
                setCallingCustomer(true)
                setTimeout(() => setCallingCustomer(false), 3000)
              }}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-800 text-xs font-semibold transition"
            >
              <Phone size={14} className="text-emerald-600" />
              {callingCustomer ? 'Calling (+91 98421)...' : 'Call Customer'}
            </button>
          </div>
        </div>
      </section>

      {/* Upcoming Section: Scheduled booking for tomorrow */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-gray-900 tracking-tight">
            Upcoming Scheduled
          </h2>
          <span className="text-xs text-gray-500">Tomorrow</span>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between hover:border-gray-200 transition">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F4F5F2] flex items-center justify-center text-[#173B35] flex-shrink-0">
              <Calendar size={20} />
            </div>
            <div>
              <h3 className="font-bold text-sm text-gray-900">
                Switch Board Repair
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Lakshmi K. • Peelamedu (2.4 km)
              </p>
              <span className="inline-block mt-1 text-[11px] font-semibold text-[#173B35] bg-[#173B35]/10 px-2 py-0.5 rounded-md">
                Tomorrow • 10:00 AM
              </span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-sm font-bold text-[#173B35]">₹179</span>
            <span className="block text-[10px] text-gray-400">Estimated</span>
          </div>
        </div>
      </section>

      {/* Recent Earnings Mini Chart */}
      <section className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-gray-900 tracking-tight">
              Weekly Earnings
            </h2>
            <p className="text-xs text-gray-500">Total this week: ₹6,378</p>
          </div>
          <Link
            href="/worker/earnings"
            className="text-xs font-semibold text-[#173B35] flex items-center gap-0.5 hover:underline"
          >
            History <ArrowUpRight size={13} />
          </Link>
        </div>

        {/* Bar chart */}
        <div className="pt-4 pb-1">
          <div className="h-28 flex items-end justify-between gap-2 px-1">
            {weeklyEarnings.map((item) => {
              const heightPercent = Math.max(15, Math.round((item.amount / maxAmount) * 100))
              return (
                <div
                  key={item.day}
                  className="flex-1 flex flex-col items-center gap-1.5 group relative"
                >
                  {/* Tooltip on hover */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-7 text-[10px] font-bold bg-gray-900 text-white px-1.5 py-0.5 rounded shadow whitespace-nowrap pointer-events-none">
                    {item.label}
                  </div>

                  <div className="w-full bg-gray-100 rounded-t-lg h-24 flex items-end overflow-hidden">
                    <div
                      style={{ height: `${heightPercent}%` }}
                      className={`w-full rounded-t-md transition-all duration-500 ${
                        item.isToday
                          ? 'bg-[#E9A34A]'
                          : 'bg-[#173B35] opacity-80 group-hover:opacity-100'
                      }`}
                    />
                  </div>
                  <span
                    className={`text-[11px] font-medium ${
                      item.isToday ? 'text-[#B46D08] font-bold' : 'text-gray-400'
                    }`}
                  >
                    {item.day}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Quick Action Buttons */}
      <section className="grid grid-cols-2 gap-3 pt-1">
        <Link
          href="/worker/bookings"
          className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:border-gray-200 hover:shadow-md transition group"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              2
            </div>
            <div>
              <span className="text-xs font-bold text-gray-900 block">
                View All Bookings
              </span>
              <span className="text-[10px] text-gray-400">2 New Requests</span>
            </div>
          </div>
          <ChevronRight
            size={16}
            className="text-gray-400 group-hover:translate-x-0.5 transition"
          />
        </Link>

        <Link
          href="/worker/earnings"
          className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:border-gray-200 hover:shadow-md transition group"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#E9A34A]/10 text-[#B46D08] flex items-center justify-center font-bold">
              ₹
            </div>
            <div>
              <span className="text-xs font-bold text-gray-900 block">
                Earnings History
              </span>
              <span className="text-[10px] text-gray-400">Payout Dec 1</span>
            </div>
          </div>
          <ChevronRight
            size={16}
            className="text-gray-400 group-hover:translate-x-0.5 transition"
          />
        </Link>
      </section>
    </div>
  )
}

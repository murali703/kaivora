'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Users, UserCheck, ClipboardList, IndianRupee, TrendingUp,
  AlertTriangle, ArrowUpRight, ArrowRight, Shield, Star,
  MapPin, CheckCircle2, Clock, Filter, Eye, Sparkles, RefreshCw
} from 'lucide-react'
import { ADMIN_STATS } from '@/lib/mock-data'
import { formatCurrency, getStatusColor, getStatusLabel } from '@/lib/utils'

const REVENUE_DATA = [
  { day: 'Mon', date: 'Nov 19', amount: 36400, percent: 62 },
  { day: 'Tue', date: 'Nov 20', amount: 42150, percent: 72 },
  { day: 'Wed', date: 'Nov 21', amount: 39800, percent: 68 },
  { day: 'Thu', date: 'Nov 22', amount: 48320, percent: 82, isToday: true },
  { day: 'Fri', date: 'Nov 23', amount: 54200, percent: 92 },
  { day: 'Sat', date: 'Nov 24', amount: 58900, percent: 100 },
  { day: 'Sun', date: 'Nov 25', amount: 53400, percent: 90 },
]

const LIVE_AREAS = [
  { name: 'Gandhipuram', count: 34, lat: '45%', lng: '52%' },
  { name: 'RS Puram', count: 32, lat: '58%', lng: '36%' },
  { name: 'Peelamedu', count: 28, lat: '38%', lng: '68%' },
  { name: 'Saibaba Colony', count: 22, lat: '32%', lng: '42%' },
  { name: 'Singanallur', count: 16, lat: '65%', lng: '74%' },
  { name: 'Race Course', count: 10, lat: '52%', lng: '48%' },
]

const ENRICHED_SERVICES = [
  { name: 'AC Service & Repair', category: 'AC Technician', bookings: 324, revenue: 194076, rating: 4.9 },
  { name: 'Full Home Deep Cleaning', category: 'Cleaning', bookings: 218, revenue: 283182, rating: 4.8 },
  { name: 'Electrical Repairs & Wiring', category: 'Electrician', bookings: 196, revenue: 97020, rating: 4.7 },
  { name: 'Plumbing & Pipe Fitting', category: 'Plumber', bookings: 167, revenue: 73832, rating: 4.6 },
  { name: 'Washing Machine Repair', category: 'Appliance Repair', bookings: 143, revenue: 85657, rating: 4.8 },
]

const RECENT_BOOKINGS_DISPLAY = [
  {
    id: 'KAI-2024-001248',
    customer: 'Karthik Raja',
    service: 'Full Home Deep Cleaning',
    worker: 'Selvam R',
    status: 'in_progress',
    amount: 1299,
    time: '10 mins ago',
  },
  {
    id: 'KAI-2024-001247',
    customer: 'Priya Venkatesh',
    service: 'Fan Installation',
    worker: 'Rajan Kumar',
    status: 'completed',
    amount: 349,
    time: '25 mins ago',
  },
  {
    id: 'KAI-2024-001246',
    customer: 'Suresh Babu',
    service: 'AC Gas Refill',
    worker: 'Prakash T',
    status: 'worker_arriving',
    amount: 1499,
    time: '42 mins ago',
  },
  {
    id: 'KAI-2024-001245',
    customer: 'Lakshmi Krishnan',
    service: 'Pipe Leak Fix',
    worker: 'Murugan S',
    status: 'completed',
    amount: 349,
    time: '1 hr ago',
  },
  {
    id: 'KAI-2024-001244',
    customer: 'Divya Meenakshi',
    service: 'Switch Board Repair',
    worker: 'Searching...',
    status: 'searching',
    amount: 199,
    time: '1.5 hrs ago',
  },
]

export default function AdminDashboardPage() {
  const [selectedDay, setSelectedDay] = useState(REVENUE_DATA[3])

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Top Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white rounded-2xl p-6 shadow-sm border border-stone-200">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#173B35] tracking-tight">
              Good morning, Admin 👋
            </h1>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Live System
            </span>
          </div>
          <p className="text-stone-500 text-sm mt-1">
            Wednesday, 25 Nov 2026 • Platform summary for Coimbatore metropolitan district
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#173B35]/5 text-[#173B35] px-4 py-2 rounded-xl border border-[#173B35]/15 text-sm font-semibold">
            <MapPin size={16} className="text-[#E9A34A]" />
            <span>Coimbatore Operations</span>
          </div>
          <button
            onClick={() => window.location.reload()}
            title="Refresh statistics"
            className="p-2.5 rounded-xl border border-stone-200 text-stone-600 hover:bg-stone-50 hover:text-[#173B35] transition-colors"
          >
            <RefreshCw size={17} />
          </button>
        </div>
      </div>

      {/* Alert Banner: Pending Verifications */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-amber-500/15 border border-amber-300/80 p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center flex-shrink-0 text-white shadow-sm">
              <AlertTriangle size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-amber-950 text-base">
                  23 Workers Pending Verification
                </h3>
                <span className="px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-amber-200/70 text-amber-900">
                  Action Required
                </span>
              </div>
              <p className="text-sm text-amber-900/80 mt-0.5">
                New trade professionals submitted Aadhaar and certificates in Coimbatore North, Peelamedu & RS Puram.
              </p>
            </div>
          </div>
          <Link
            href="/admin/verifications"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#173B35] text-white text-sm font-semibold hover:bg-[#1f4c44] transition-all shadow-sm hover:shadow"
          >
            <span>Review Applications</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Customers */}
        <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Total Customers
            </span>
            <div className="w-10 h-10 rounded-xl bg-[#173B35]/10 text-[#173B35] flex items-center justify-center">
              <Users size={20} />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-extrabold text-[#173B35] tracking-tight">
              12,847
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-emerald-600">
              <TrendingUp size={14} />
              <span>+8.3% ↑</span>
              <span className="text-stone-400 font-normal">from last month</span>
            </div>
          </div>
        </div>

        {/* Card 2: Active Workers */}
        <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Active Workers
            </span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <UserCheck size={20} />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-extrabold text-[#173B35] tracking-tight">
              638
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-emerald-600">
              <TrendingUp size={14} />
              <span>+12.1% ↑</span>
              <span className="text-stone-400 font-normal">across 8 categories</span>
            </div>
          </div>
        </div>

        {/* Card 3: Today's Bookings */}
        <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Today's Bookings
            </span>
            <div className="w-10 h-10 rounded-xl bg-[#E9A34A]/15 text-[#b07119] flex items-center justify-center">
              <ClipboardList size={20} />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-extrabold text-[#173B35] tracking-tight">
              142
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-emerald-600">
              <TrendingUp size={14} />
              <span>+5 bookings</span>
              <span className="text-stone-400 font-normal">higher than yesterday</span>
            </div>
          </div>
        </div>

        {/* Card 4: Today's Revenue */}
        <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Today's Revenue
            </span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <IndianRupee size={20} />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-extrabold text-[#173B35] tracking-tight">
              ₹48,320
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-xs font-medium text-emerald-600">
              <TrendingUp size={14} />
              <span>+18.4% ↑</span>
              <span className="text-stone-400 font-normal">vs daily average</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: 7-Day Revenue Chart & Live Active Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Revenue Chart (7 Columns on large screens) */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-[#173B35]">7-Day Revenue Performance</h2>
              <p className="text-xs text-stone-500 mt-0.5">Daily platform GMV across all completed and active jobs</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-stone-400 font-medium">Weekly Total</span>
              <div className="text-xl font-black text-[#173B35]">₹3,33,170</div>
            </div>
          </div>

          {/* Selected day preview banner */}
          <div className="mb-6 bg-stone-50 rounded-xl p-3 flex items-center justify-between text-xs border border-stone-100">
            <span className="text-stone-600 font-medium">
              Highlighted: <strong className="text-[#173B35]">{selectedDay.day} ({selectedDay.date})</strong>
            </span>
            <span className="font-bold text-[#173B35] text-sm">
              {formatCurrency(selectedDay.amount)}
              {selectedDay.isToday && (
                <span className="ml-2 px-2 py-0.5 rounded-full text-[10px] bg-[#E9A34A] text-[#173B35] font-black">
                  TODAY
                </span>
              )}
            </span>
          </div>

          {/* 7-Day Bars */}
          <div className="h-56 flex items-end justify-between gap-3 pt-6 pb-2 px-2 border-b border-stone-100">
            {REVENUE_DATA.map((bar) => {
              const isSelected = selectedDay.day === bar.day
              return (
                <div
                  key={bar.day}
                  onClick={() => setSelectedDay(bar)}
                  className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer"
                >
                  {/* Amount label on hover or selected */}
                  <div
                    className={`text-[11px] font-bold mb-2 transition-all ${
                      isSelected ? 'text-[#173B35] scale-105' : 'text-stone-400 group-hover:text-stone-700'
                    }`}
                  >
                    ₹{(bar.amount / 1000).toFixed(1)}k
                  </div>

                  {/* Bar container */}
                  <div className="w-full max-w-[48px] h-40 bg-stone-100 rounded-t-xl overflow-hidden flex items-end p-1">
                    <div
                      style={{ height: `${bar.percent}%` }}
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        bar.isToday
                          ? 'bg-[#E9A34A] shadow-md shadow-amber-400/30'
                          : isSelected
                          ? 'bg-[#173B35]'
                          : 'bg-[#173B35]/70 group-hover:bg-[#173B35]'
                      }`}
                    />
                  </div>

                  {/* Day label */}
                  <span
                    className={`text-xs mt-3 font-semibold ${
                      isSelected ? 'text-[#173B35]' : 'text-stone-500'
                    }`}
                  >
                    {bar.day}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-stone-500 mt-4 px-1">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#E9A34A]" /> Today's revenue
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#173B35]" /> Previous days
            </span>
            <span className="text-emerald-600 font-semibold">+18.4% growth vs previous 7-day cycle</span>
          </div>
        </div>

        {/* Active Booking Map Placeholder (5 Columns) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#173B35] via-[#15342f] to-[#0d221e] rounded-2xl p-6 text-white shadow-md relative overflow-hidden flex flex-col justify-between">
          {/* Subtle radar / grid background */}
          <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#E9A34A_1px,transparent_1px)] [background-size:16px_16px]" />

          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                  Live Bookings Map
                </h2>
                <p className="text-xs text-white/70 mt-0.5">Real-time geo-distribution in Coimbatore</p>
              </div>
              <div className="inline-flex items-center gap-2 bg-[#E9A34A] text-[#173B35] px-3 py-1 rounded-full text-xs font-black shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#173B35] animate-ping" />
                142 Active
              </div>
            </div>

            {/* Stylized Coimbatore Hub visualization */}
            <div className="mt-6 relative h-48 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center">
              {/* Concentric radar circles */}
              <div className="absolute w-44 h-44 rounded-full border border-emerald-400/20" />
              <div className="absolute w-28 h-28 rounded-full border border-emerald-400/25" />
              <div className="absolute w-12 h-12 rounded-full border border-amber-400/30" />

              {/* Area pins */}
              {LIVE_AREAS.map((area, idx) => (
                <div
                  key={area.name}
                  style={{ top: area.lat, left: area.lng }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                >
                  <div className="relative flex items-center justify-center">
                    <span className="absolute w-6 h-6 rounded-full bg-[#E9A34A]/30 animate-ping" />
                    <span className="relative w-3.5 h-3.5 rounded-full bg-[#E9A34A] border-2 border-[#173B35]" />
                  </div>
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#173B35]/90 border border-white/20 text-[10px] font-bold text-white px-2 py-0.5 rounded shadow whitespace-nowrap">
                    {area.name}: {area.count}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Area quick summary breakdown */}
          <div className="relative z-10 mt-4 pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-center">
            <div className="bg-white/5 rounded-lg p-2">
              <div className="text-[10px] text-white/60">Gandhipuram</div>
              <div className="text-sm font-extrabold text-white">34 Live</div>
            </div>
            <div className="bg-white/5 rounded-lg p-2">
              <div className="text-[10px] text-white/60">RS Puram</div>
              <div className="text-sm font-extrabold text-white">32 Live</div>
            </div>
            <div className="bg-white/5 rounded-lg p-2">
              <div className="text-[10px] text-white/60">Peelamedu</div>
              <div className="text-sm font-extrabold text-white">28 Live</div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Services & Recent Bookings Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Top Services Table (5 Columns) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-stone-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-[#173B35]">Top Performing Services</h2>
                <p className="text-xs text-stone-500 mt-0.5">Highest demand and revenue drivers</p>
              </div>
              <Link
                href="/admin/services"
                className="text-xs font-semibold text-[#173B35] hover:text-[#E9A34A] flex items-center gap-1"
              >
                <span>View all</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-stone-100 text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                    <th className="pb-3">Service</th>
                    <th className="pb-3 text-center">Bookings</th>
                    <th className="pb-3 text-right">Revenue</th>
                    <th className="pb-3 text-right">Rating</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-xs">
                  {ENRICHED_SERVICES.map((svc) => (
                    <tr key={svc.name} className="hover:bg-stone-50/70 transition-colors">
                      <td className="py-3">
                        <div className="font-semibold text-stone-800">{svc.name}</div>
                        <div className="text-[11px] text-stone-400">{svc.category}</div>
                      </td>
                      <td className="py-3 text-center font-bold text-stone-700">
                        {svc.bookings}
                      </td>
                      <td className="py-3 text-right font-extrabold text-[#173B35]">
                        {formatCurrency(svc.revenue)}
                      </td>
                      <td className="py-3 text-right">
                        <span className="inline-flex items-center gap-1 font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                          <Star size={11} className="fill-amber-500 text-amber-500" />
                          {svc.rating}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Recent Bookings Mini Table (7 Columns) */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-stone-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-[#173B35]">Recent Bookings</h2>
                <p className="text-xs text-stone-500 mt-0.5">Live dispatch queue and recent completions</p>
              </div>
              <Link
                href="/admin/bookings"
                className="text-xs font-semibold text-[#173B35] hover:text-[#E9A34A] flex items-center gap-1"
              >
                <span>View all (142)</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-stone-100 text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                    <th className="pb-3">Booking #</th>
                    <th className="pb-3">Customer</th>
                    <th className="pb-3">Service</th>
                    <th className="pb-3">Worker</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-xs">
                  {RECENT_BOOKINGS_DISPLAY.map((b) => (
                    <tr key={b.id} className="hover:bg-stone-50/70 transition-colors">
                      <td className="py-3 font-mono font-bold text-[#173B35]">
                        {b.id}
                      </td>
                      <td className="py-3">
                        <div className="font-semibold text-stone-800">{b.customer}</div>
                        <div className="text-[10px] text-stone-400">{b.time}</div>
                      </td>
                      <td className="py-3 text-stone-600 truncate max-w-[140px]" title={b.service}>
                        {b.service}
                      </td>
                      <td className="py-3 font-medium text-stone-700">
                        {b.worker}
                      </td>
                      <td className="py-3">
                        <span
                          className="px-2.5 py-1 rounded-full text-[11px] font-bold inline-block"
                          style={{
                            backgroundColor: `${getStatusColor(b.status)}15`,
                            color: getStatusColor(b.status),
                          }}
                        >
                          {getStatusLabel(b.status)}
                        </span>
                      </td>
                      <td className="py-3 text-right font-extrabold text-[#173B35]">
                        {formatCurrency(b.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Links Row */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
        <h3 className="text-sm font-bold uppercase tracking-wider text-stone-500 mb-4">
          Quick Management Navigation
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link
            href="/admin/customers"
            className="group p-4 rounded-xl border border-stone-200 bg-stone-50/50 hover:bg-[#173B35] hover:border-[#173B35] hover:text-white transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white group-hover:bg-white/10 flex items-center justify-center text-[#173B35] group-hover:text-[#E9A34A] transition-colors shadow-sm">
                <Users size={19} />
              </div>
              <div>
                <div className="font-bold text-sm text-stone-800 group-hover:text-white">Customers</div>
                <div className="text-[11px] text-stone-400 group-hover:text-white/70">12,847 Accounts</div>
              </div>
            </div>
            <ArrowRight size={16} className="text-stone-400 group-hover:text-[#E9A34A] transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href="/admin/workers"
            className="group p-4 rounded-xl border border-stone-200 bg-stone-50/50 hover:bg-[#173B35] hover:border-[#173B35] hover:text-white transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white group-hover:bg-white/10 flex items-center justify-center text-[#173B35] group-hover:text-[#E9A34A] transition-colors shadow-sm">
                <UserCheck size={19} />
              </div>
              <div>
                <div className="font-bold text-sm text-stone-800 group-hover:text-white">Workers</div>
                <div className="text-[11px] text-stone-400 group-hover:text-white/70">638 Service Pros</div>
              </div>
            </div>
            <ArrowRight size={16} className="text-stone-400 group-hover:text-[#E9A34A] transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href="/admin/verifications"
            className="group p-4 rounded-xl border border-stone-200 bg-stone-50/50 hover:bg-[#173B35] hover:border-[#173B35] hover:text-white transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white group-hover:bg-white/10 flex items-center justify-center text-[#173B35] group-hover:text-[#E9A34A] transition-colors shadow-sm">
                <Shield size={19} />
              </div>
              <div>
                <div className="font-bold text-sm text-stone-800 group-hover:text-white">Verifications</div>
                <div className="text-[11px] text-stone-400 group-hover:text-white/70">23 Applications</div>
              </div>
            </div>
            <ArrowRight size={16} className="text-stone-400 group-hover:text-[#E9A34A] transition-transform group-hover:translate-x-1" />
          </Link>

          <Link
            href="/admin/payments"
            className="group p-4 rounded-xl border border-stone-200 bg-stone-50/50 hover:bg-[#173B35] hover:border-[#173B35] hover:text-white transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white group-hover:bg-white/10 flex items-center justify-center text-[#173B35] group-hover:text-[#E9A34A] transition-colors shadow-sm">
                <IndianRupee size={19} />
              </div>
              <div>
                <div className="font-bold text-sm text-stone-800 group-hover:text-white">Reports & Revenue</div>
                <div className="text-[11px] text-stone-400 group-hover:text-white/70">Payouts & Splits</div>
              </div>
            </div>
            <ArrowRight size={16} className="text-stone-400 group-hover:text-[#E9A34A] transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  )
}

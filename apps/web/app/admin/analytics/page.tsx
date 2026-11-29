'use client'

import { useState } from 'react'
import {
  TrendingUp, TrendingDown, IndianRupee, Users, ShoppingBag,
  Award, Clock, Calendar, ArrowUpRight, BarChart3, PieChart,
  MapPin, Filter, Download, ChevronDown, Sparkles
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

type PeriodType = 'today' | '7d' | '30d' | '90d' | 'custom'

const REVENUE_BY_DAY = [
  { day: 'Mon', date: '19 Nov', gmv: 142000, commission: 14200, bookings: 152, heightPct: 68 },
  { day: 'Tue', date: '20 Nov', gmv: 158000, commission: 15800, bookings: 168, heightPct: 75 },
  { day: 'Wed', date: '21 Nov', gmv: 172000, commission: 17200, bookings: 184, heightPct: 82 },
  { day: 'Thu', date: '22 Nov', gmv: 189000, commission: 18900, bookings: 201, heightPct: 90 },
  { day: 'Fri', date: '23 Nov', gmv: 210000, commission: 21000, bookings: 224, heightPct: 100 },
  { day: 'Sat', date: '24 Nov', gmv: 204000, commission: 20400, bookings: 216, heightPct: 97 },
  { day: 'Sun', date: '25 Nov', gmv: 209560, commission: 20956, bookings: 221, heightPct: 99 },
]

const CATEGORY_STATS = [
  { name: 'AC Service & Repair', pct: 28, bookings: 360, revenue: 432000, color: '#173B35' },
  { name: 'Full Deep Cleaning', pct: 18, bookings: 231, revenue: 288750, color: '#E9A34A' },
  { name: 'Electrical & Wiring', pct: 16, bookings: 205, revenue: 164000, color: '#2E7D52' },
  { name: 'Plumbing & Pipes', pct: 14, bookings: 180, revenue: 144000, color: '#3B82F6' },
  { name: 'Appliance Repair', pct: 12, bookings: 154, revenue: 154000, color: '#8B5CF6' },
  { name: 'Carpentry & Woodwork', pct: 7, bookings: 90, revenue: 63000, color: '#EC4899' },
  { name: 'Painting & Waterproofing', pct: 5, bookings: 64, revenue: 38810, color: '#14B8A6' },
]

const CITY_HEATMAP_AREAS = [
  { name: 'RS Puram', intensity: 'High', bookings: 245, revenue: 289000, bg: 'bg-[#173B35] text-white', dot: 'bg-[#E9A34A]' },
  { name: 'Gandhipuram', intensity: 'High', bookings: 232, revenue: 245000, bg: 'bg-[#173B35] text-white', dot: 'bg-[#E9A34A]' },
  { name: 'Peelamedu', intensity: 'Med-High', bookings: 198, revenue: 210000, bg: 'bg-[#1f4c44] text-white', dot: 'bg-emerald-400' },
  { name: 'Saibaba Colony', intensity: 'Medium', bookings: 164, revenue: 175000, bg: 'bg-[#2a6358] text-white', dot: 'bg-amber-300' },
  { name: 'Saravanampatti', intensity: 'Medium', bookings: 152, revenue: 168000, bg: 'bg-[#3b7c70] text-white', dot: 'bg-amber-300' },
  { name: 'Singanallur', intensity: 'Medium', bookings: 120, revenue: 124000, bg: 'bg-[#509386] text-white', dot: 'bg-emerald-300' },
  { name: 'Ramanathapuram', intensity: 'Low-Med', bookings: 95, revenue: 98000, bg: 'bg-[#73aba0] text-stone-900', dot: 'bg-stone-300' },
  { name: 'Town Hall', intensity: 'Low', bookings: 78, revenue: 74560, bg: 'bg-[#a3cbbf] text-stone-900', dot: 'bg-stone-400' },
]

// 7 days x 24 hours intensity (0 = none, 1 = low, 2 = med, 3 = high, 4 = peak)
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const PEAK_HEATMAP: number[][] = [
  // Mon
  [0, 0, 0, 0, 0, 0, 1, 2, 4, 4, 3, 3, 2, 2, 2, 3, 4, 4, 3, 2, 1, 1, 0, 0],
  // Tue
  [0, 0, 0, 0, 0, 0, 1, 2, 3, 4, 3, 3, 2, 2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 0],
  // Wed
  [0, 0, 0, 0, 0, 0, 1, 3, 4, 4, 3, 3, 2, 2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 0],
  // Thu
  [0, 0, 0, 0, 0, 0, 1, 3, 4, 4, 3, 3, 2, 2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 0],
  // Fri
  [0, 0, 0, 0, 0, 0, 1, 2, 3, 4, 4, 3, 2, 2, 3, 4, 4, 4, 4, 3, 2, 1, 0, 0],
  // Sat
  [0, 0, 0, 0, 0, 0, 1, 3, 4, 4, 4, 4, 3, 3, 3, 4, 4, 4, 4, 3, 2, 1, 0, 0],
  // Sun
  [0, 0, 0, 0, 0, 0, 1, 2, 4, 4, 4, 4, 4, 3, 3, 4, 4, 4, 3, 3, 2, 1, 0, 0],
]

const TOP_WORKERS = [
  { rank: 1, name: 'Rajan K.', category: 'Electrician', jobs: 94, revenue: 84200, rating: 4.9, responseTime: '6 mins' },
  { rank: 2, name: 'Murugan S.', category: 'Plumber', jobs: 88, revenue: 72400, rating: 4.8, responseTime: '8 mins' },
  { rank: 3, name: 'Prakash T.', category: 'AC Technician', jobs: 82, revenue: 118500, rating: 4.9, responseTime: '5 mins' },
  { rank: 4, name: 'Selvam R.', category: 'Cleaning', jobs: 76, revenue: 92000, rating: 4.9, responseTime: '9 mins' },
  { rank: 5, name: 'Karthik M.', category: 'Electrician', jobs: 71, revenue: 64800, rating: 4.7, responseTime: '7 mins' },
  { rank: 6, name: 'Senthil V.', category: 'Plumber', jobs: 68, revenue: 58300, rating: 4.8, responseTime: '10 mins' },
  { rank: 7, name: 'Anbu R.', category: 'Carpenter', jobs: 62, revenue: 52400, rating: 4.8, responseTime: '12 mins' },
  { rank: 8, name: 'Dinesh P.', category: 'Appliance Repair', jobs: 59, revenue: 66200, rating: 4.7, responseTime: '8 mins' },
  { rank: 9, name: 'Vijay K.', category: 'AC Technician', jobs: 54, revenue: 78900, rating: 4.9, responseTime: '7 mins' },
  { rank: 10, name: 'Ramesh B.', category: 'Painter', jobs: 48, revenue: 44500, rating: 4.6, responseTime: '14 mins' },
]

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<PeriodType>('30d')
  const [selectedDayIndex, setSelectedDayIndex] = useState(6)
  const activeDay = REVENUE_BY_DAY[selectedDayIndex]

  const getHeatmapColor = (level: number) => {
    switch (level) {
      case 4: return 'bg-[#173B35]' // peak
      case 3: return 'bg-[#2E7D52]' // high
      case 2: return 'bg-[#E9A34A]' // medium
      case 1: return 'bg-[#fcd34d]/60' // low
      default: return 'bg-stone-100' // none
    }
  }

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white rounded-2xl p-6 shadow-sm border border-stone-200">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#173B35] tracking-tight">
              Analytics & Reports
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E9A34A]/20 text-[#173B35]">
              Real-time
            </span>
          </div>
          <p className="text-stone-500 text-sm mt-1">
            Platform performance metrics, category distribution, heatmaps and cohort economics
          </p>
        </div>

        {/* Period Selector */}
        <div className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-xl self-start md:self-auto">
          {(['today', '7d', '30d', '90d', 'custom'] as PeriodType[]).map((p) => {
            const labels: Record<PeriodType, string> = {
              today: 'Today',
              '7d': '7 Days',
              '30d': '30 Days',
              '90d': '90 Days',
              custom: 'Custom',
            }
            return (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  period === p
                    ? 'bg-[#173B35] text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {labels[p]}
              </button>
            )
          })}
        </div>
      </div>

      {/* 4 KPI Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Total GMV */}
        <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Total GMV
            </span>
            <div className="w-10 h-10 rounded-xl bg-[#173B35]/10 text-[#173B35] flex items-center justify-center">
              <IndianRupee size={20} />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-[#173B35] tracking-tight">
              ₹12,84,560
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-emerald-600">
              <TrendingUp size={14} />
              <span>+14.2%</span>
              <span className="text-stone-400 font-normal">vs previous 30 days</span>
            </div>
          </div>
        </div>

        {/* KPI 2: Platform Revenue */}
        <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Platform Revenue (10%)
            </span>
            <div className="w-10 h-10 rounded-xl bg-[#E9A34A]/20 text-[#b07119] flex items-center justify-center">
              <Award size={20} />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-[#173B35] tracking-tight">
              ₹1,28,456
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-emerald-600">
              <TrendingUp size={14} />
              <span>+14.2%</span>
              <span className="text-stone-400 font-normal">10% fixed commission</span>
            </div>
          </div>
        </div>

        {/* KPI 3: Worker Payouts */}
        <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Worker Payouts (90%)
            </span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Users size={20} />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-stone-800 tracking-tight">
              ₹11,56,104
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-emerald-600">
              <TrendingUp size={14} />
              <span>100% on-time</span>
              <span className="text-stone-400 font-normal">via UPI / IMPS</span>
            </div>
          </div>
        </div>

        {/* KPI 4: Avg Booking Value */}
        <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Avg Booking Value
            </span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <ShoppingBag size={20} />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-extrabold text-[#173B35] tracking-tight">
              ₹942
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-emerald-600">
              <TrendingUp size={14} />
              <span>+6.5%</span>
              <span className="text-stone-400 font-normal">higher basket size</span>
            </div>
          </div>
        </div>
      </div>

      {/* Row: Revenue Trend & Category Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Revenue Trend Visual Bar Chart */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-[#173B35]">Revenue Trend (Last 7 Days)</h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Daily GMV trajectory and platform earnings in Coimbatore
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs text-stone-400 font-medium">Selected Day GMV</span>
              <div className="text-lg font-black text-[#173B35]">{formatCurrency(activeDay.gmv)}</div>
            </div>
          </div>

          {/* Interactive selected pill */}
          <div className="bg-[#173B35]/5 border border-[#173B35]/10 rounded-xl p-3 mb-6 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#173B35]">{activeDay.day}, {activeDay.date}:</span>
              <span className="text-stone-600">{activeDay.bookings} completed bookings</span>
            </div>
            <div className="flex items-center gap-4">
              <div>
                <span className="text-stone-400">Platform Comm:</span>{' '}
                <strong className="text-emerald-700">{formatCurrency(activeDay.commission)}</strong>
              </div>
              <div>
                <span className="text-stone-400">Worker Share:</span>{' '}
                <strong className="text-stone-800">{formatCurrency(activeDay.gmv - activeDay.commission)}</strong>
              </div>
            </div>
          </div>

          {/* CSS Flex Bar Chart */}
          <div className="h-56 flex items-end justify-between gap-3 pt-6 pb-2 px-2 border-b border-stone-100">
            {REVENUE_BY_DAY.map((bar, idx) => {
              const isSelected = selectedDayIndex === idx
              return (
                <div
                  key={bar.day}
                  onClick={() => setSelectedDayIndex(idx)}
                  className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer"
                >
                  <div
                    className={`text-[11px] font-bold mb-2 transition-all ${
                      isSelected ? 'text-[#173B35] scale-110' : 'text-stone-400 group-hover:text-stone-700'
                    }`}
                  >
                    ₹{(bar.gmv / 1000).toFixed(0)}k
                  </div>

                  <div className="w-full max-w-[46px] h-40 bg-stone-100 rounded-t-xl overflow-hidden flex items-end p-1">
                    <div
                      style={{ height: `${bar.heightPct}%` }}
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        isSelected
                          ? 'bg-[#E9A34A] shadow-md shadow-amber-400/30'
                          : 'bg-[#173B35] hover:bg-[#1f4c44]'
                      }`}
                    />
                  </div>

                  <span
                    className={`text-xs mt-3 font-semibold ${
                      isSelected ? 'text-[#173B35] font-extrabold' : 'text-stone-500'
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
              <span className="w-3 h-3 rounded-sm bg-[#E9A34A]" /> Active Selected
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#173B35]" /> Daily GMV
            </span>
            <span className="text-emerald-700 font-bold">+18.5% Week-over-Week</span>
          </div>
        </div>

        {/* Bookings by Service Category - Horizontal Bar Chart */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-stone-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-[#173B35]">Bookings by Category</h2>
                <p className="text-xs text-stone-500 mt-0.5">Distribution across 7 core trade verticals</p>
              </div>
              <span className="text-xs font-bold text-stone-400">1,284 total</span>
            </div>

            <div className="space-y-3.5 mt-4">
              {CATEGORY_STATS.map((cat) => (
                <div key={cat.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-stone-800">{cat.name}</span>
                    <span className="text-stone-500">
                      <strong className="text-stone-900">{cat.pct}%</strong> ({cat.bookings} jobs)
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${cat.pct}%`, backgroundColor: cat.color }}
                      className="h-full rounded-full transition-all duration-500"
                    />
                  </div>
                  <div className="text-[10px] text-stone-400 text-right">
                    Revenue: {formatCurrency(cat.revenue)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Row: City Heatmap & Peak Hours Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* City Heatmap */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-[#173B35] flex items-center gap-2">
                <MapPin size={18} className="text-[#E9A34A]" />
                <span>City Heatmap</span>
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Coimbatore neighborhood density and booking volume
              </p>
            </div>
            <span className="px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200">
              8 Hubs
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            {CITY_HEATMAP_AREAS.map((area) => (
              <div
                key={area.name}
                className={`${area.bg} rounded-xl p-3.5 shadow-sm transition-all hover:scale-[1.02] flex flex-col justify-between`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm tracking-tight">{area.name}</span>
                  <span className={`w-2 h-2 rounded-full ${area.dot}`} />
                </div>
                <div className="mt-3 flex items-baseline justify-between text-xs">
                  <span className="opacity-80">{area.intensity}</span>
                  <span className="font-extrabold">{area.bookings} jobs</span>
                </div>
                <div className="text-[11px] opacity-75 mt-0.5 font-mono">
                  {formatCurrency(area.revenue)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Peak Hours Heatmap (7 rows x 24 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-lg font-bold text-[#173B35] flex items-center gap-2">
                <Clock size={18} className="text-[#E9A34A]" />
                <span>Peak Hours Heatmap</span>
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Dispatch intensity by day of week and 24-hour clock
              </p>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-2 text-[10px] text-stone-500">
              <span>Less</span>
              <div className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-stone-100" />
                <span className="w-2.5 h-2.5 rounded-xs bg-[#fcd34d]/60" />
                <span className="w-2.5 h-2.5 rounded-xs bg-[#E9A34A]" />
                <span className="w-2.5 h-2.5 rounded-xs bg-[#2E7D52]" />
                <span className="w-2.5 h-2.5 rounded-xs bg-[#173B35]" />
              </div>
              <span>Peak</span>
            </div>
          </div>

          {/* 24 Hour Column Labels */}
          <div className="overflow-x-auto mt-4">
            <div className="min-w-[500px]">
              <div className="grid grid-cols-[48px_repeat(24,1fr)] gap-1 text-[9px] text-stone-400 font-semibold mb-1 text-center">
                <div className="text-left">Day</div>
                {Array.from({ length: 24 }).map((_, h) => (
                  <div key={h}>{h % 3 === 0 ? `${h}h` : ''}</div>
                ))}
              </div>

              {/* Grid Rows */}
              <div className="space-y-1.5">
                {DAYS.map((day, dayIdx) => (
                  <div key={day} className="grid grid-cols-[48px_repeat(24,1fr)] gap-1 items-center">
                    <span className="text-xs font-bold text-stone-700">{day}</span>
                    {PEAK_HEATMAP[dayIdx].map((lvl, hr) => (
                      <div
                        key={hr}
                        title={`${day} @ ${hr}:00 - Level ${lvl}`}
                        className={`h-5 rounded-xs ${getHeatmapColor(lvl)} transition-transform hover:scale-125 cursor-pointer`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-600 flex items-center justify-between">
            <span>🔥 Primary rush window: <strong>8:00 AM – 11:30 AM</strong> and <strong>4:00 PM – 7:30 PM</strong></span>
            <span className="text-[#173B35] font-bold">Recommended worker shift incentive: 7–10 AM</span>
          </div>
        </div>
      </div>

      {/* Row: Worker Performance & Customer Retention */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Worker Performance Table */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-[#173B35]">Top 10 Worker Performance</h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Highest rated service professionals by volume, revenue and SLA response
              </p>
            </div>
            <span className="text-xs font-semibold text-[#173B35] bg-stone-100 px-3 py-1 rounded-lg">
              Ranked by Completed Jobs
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-400 font-bold">
                  <th className="py-2.5">Rank & Name</th>
                  <th className="py-2.5">Service Trade</th>
                  <th className="py-2.5 text-center">Jobs Done</th>
                  <th className="py-2.5 text-right">GMV Generated</th>
                  <th className="py-2.5 text-center">Rating</th>
                  <th className="py-2.5 text-right">Avg Response</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-xs">
                {TOP_WORKERS.map((worker) => (
                  <tr key={worker.rank} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-2.5">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-stone-100 text-stone-700 text-[10px] font-bold flex items-center justify-center">
                          {worker.rank}
                        </span>
                        <span className="font-bold text-stone-900">{worker.name}</span>
                      </div>
                    </td>
                    <td className="py-2.5">
                      <span className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 text-[11px] font-medium">
                        {worker.category}
                      </span>
                    </td>
                    <td className="py-2.5 text-center font-extrabold text-stone-800">
                      {worker.jobs}
                    </td>
                    <td className="py-2.5 text-right font-extrabold text-[#173B35]">
                      {formatCurrency(worker.revenue)}
                    </td>
                    <td className="py-2.5 text-center">
                      <span className="inline-flex items-center gap-1 font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                        ★ {worker.rating}
                      </span>
                    </td>
                    <td className="py-2.5 text-right text-stone-600 font-medium">
                      {worker.responseTime}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Customer Retention Ring / Pie Stats */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-stone-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-[#173B35]">Customer Retention</h2>
                <p className="text-xs text-stone-500 mt-0.5">New vs Returning user mix</p>
              </div>
              <PieChart size={18} className="text-[#E9A34A]" />
            </div>

            {/* Circular Pie Chart Visualization via SVG */}
            <div className="my-6 flex flex-col items-center">
              <div className="relative w-40 h-40">
                <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                  {/* Background Circle (New 40%) */}
                  <path
                    className="text-[#E9A34A]"
                    strokeWidth="4.5"
                    strokeDasharray="40, 100"
                    strokeDashoffset="0"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  {/* Returning Circle (60%) */}
                  <path
                    className="text-[#173B35]"
                    strokeWidth="4.5"
                    strokeDasharray="60, 100"
                    strokeDashoffset="-40"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-2xl font-black text-[#173B35]">60%</span>
                  <span className="text-[10px] uppercase font-bold text-stone-400">Repeat</span>
                </div>
              </div>

              {/* Legend & Stats */}
              <div className="w-full grid grid-cols-2 gap-3 mt-4 text-center">
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                  <div className="flex items-center justify-center gap-1.5 text-xs text-stone-500 font-semibold mb-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#173B35]" />
                    <span>Returning (60%)</span>
                  </div>
                  <div className="text-lg font-extrabold text-[#173B35]">7,708</div>
                </div>

                <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                  <div className="flex items-center justify-center gap-1.5 text-xs text-stone-500 font-semibold mb-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E9A34A]" />
                    <span>New (40%)</span>
                  </div>
                  <div className="text-lg font-extrabold text-[#173B35]">5,139</div>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs border-t border-stone-100 pt-4">
              <div className="flex items-center justify-between text-stone-600">
                <span>30-Day Repeat Rate</span>
                <strong className="text-stone-900 font-bold">38.4%</strong>
              </div>
              <div className="flex items-center justify-between text-stone-600">
                <span>Average Customer Lifetime Value (LTV)</span>
                <strong className="text-stone-900 font-bold">₹2,840</strong>
              </div>
              <div className="flex items-center justify-between text-stone-600">
                <span>Churn Rate (Inactive &gt; 90d)</span>
                <strong className="text-stone-900 font-bold">4.2%</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

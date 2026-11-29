'use client'

import { useState } from 'react'
import {
  Percent, IndianRupee, Calendar, History, TrendingUp,
  AlertCircle, CheckCircle2, Shield, Save, ArrowUpRight,
  Info, Sparkles, Check
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface RateHistoryItem {
  id: string
  dateChanged: string
  oldRate: number
  newRate: number
  changedBy: string
  notes: string
}

const INITIAL_HISTORY: RateHistoryItem[] = [
  {
    id: 'RH-001',
    dateChanged: '01 Dec 2024',
    oldRate: 12,
    newRate: 10,
    changedBy: 'Super Admin',
    notes: 'Reduced take-rate from 12% to 10% to incentivize high-quality partner onboarding in Coimbatore.',
  },
  {
    id: 'RH-002',
    dateChanged: '01 Aug 2024',
    oldRate: 15,
    newRate: 12,
    changedBy: 'Management Board',
    notes: 'Seasonal festive discount adjustment for all Tamil Nadu tier-2 district launches.',
  },
  {
    id: 'RH-003',
    dateChanged: '15 Jan 2024',
    oldRate: 10,
    newRate: 15,
    changedBy: 'Finance Lead',
    notes: 'Initial standard launch commission structure.',
  },
]

const CATEGORY_BREAKDOWN = [
  { category: 'AC Service & Repair', bookings: 360, gmv: 432000, rate: 10, commission: 43200, payout: 388800 },
  { category: 'Full Deep Cleaning', bookings: 231, gmv: 288750, rate: 10, commission: 28875, payout: 259875 },
  { category: 'Electrical & Wiring', bookings: 205, gmv: 164000, rate: 10, commission: 16400, payout: 147600 },
  { category: 'Plumbing & Drainage', bookings: 180, gmv: 144000, rate: 10, commission: 14400, payout: 129600 },
  { category: 'Appliance Repair', bookings: 154, gmv: 154000, rate: 10, commission: 15400, payout: 138600 },
  { category: 'Carpentry & Furniture', bookings: 90, gmv: 63000, rate: 10, commission: 6300, payout: 56700 },
  { category: 'Painting & Waterproofing', bookings: 64, gmv: 38810, rate: 10, commission: 3881, payout: 34929 },
]

export default function CommissionPage() {
  const [currentRate, setCurrentRate] = useState(10)
  const [effectiveDateLabel, setEffectiveDateLabel] = useState('Effective from Dec 1, 2024')
  const [history, setHistory] = useState<RateHistoryItem[]>(INITIAL_HISTORY)

  // Form states
  const [newRateInput, setNewRateInput] = useState('10')
  const [newDateInput, setNewDateInput] = useState('2026-12-01')
  const [newNotesInput, setNewNotesInput] = useState('')
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  const handleUpdateRate = (e: React.FormEvent) => {
    e.preventDefault()
    const rateNum = parseFloat(newRateInput)
    if (isNaN(rateNum) || rateNum <= 0 || rateNum > 50) {
      showToast('Please enter a valid commission rate between 1% and 50%.')
      return
    }

    const newRecord: RateHistoryItem = {
      id: `RH-${String(history.length + 1).padStart(3, '0')}`,
      dateChanged: new Date(newDateInput).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      oldRate: currentRate,
      newRate: rateNum,
      changedBy: 'Super Admin',
      notes: newNotesInput || 'Periodic marketplace tariff update.',
    }

    setHistory([newRecord, ...history])
    setCurrentRate(rateNum)
    setEffectiveDateLabel(`Effective from ${newRecord.dateChanged}`)
    setNewNotesInput('')
    showToast(`Commission rate successfully updated to ${rateNum}%.`)
  }

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-[#173B35] text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 border border-[#E9A34A]/40 text-sm animate-in fade-in slide-in-from-top-2">
          <Check size={18} className="text-[#E9A34A]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#173B35] tracking-tight">
            Commission Settings
          </h1>
          <p className="text-stone-500 text-sm mt-0.5">
            Configure platform service take-rate, track margin history and review category payouts
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200 shadow-sm">
          <CheckCircle2 size={16} className="text-emerald-600" />
          <span>Transparent 90/10 Partner Split</span>
        </div>
      </div>

      {/* Top Row: Current Rate Card & Update Rate Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Big Rate Card Display */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#173B35] via-[#1c4740] to-[#122e2a] text-white rounded-2xl p-6 shadow-md flex flex-col justify-between relative overflow-hidden">
          <div className="absolute right-0 top-0 w-48 h-48 bg-[#E9A34A]/10 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest font-bold text-white/60">
                Current Take-Rate
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-[#E9A34A] text-[#173B35]">
                ACTIVE
              </span>
            </div>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-6xl md:text-7xl font-black text-white tracking-tight">
                {currentRate}%
              </span>
              <span className="text-lg text-white/70 font-semibold">fixed cut</span>
            </div>

            <div className="mt-3 flex items-center gap-2 text-sm text-[#E9A34A] font-medium">
              <Calendar size={15} />
              <span>{effectiveDateLabel}</span>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 text-xs text-white/70 space-y-1.5">
            <div className="flex items-center justify-between">
              <span>Platform Take:</span>
              <strong className="text-white font-bold">{currentRate}% of booking subtotal</strong>
            </div>
            <div className="flex items-center justify-between">
              <span>Worker Retains:</span>
              <strong className="text-[#E9A34A] font-bold">{100 - currentRate}% (paid daily via UPI)</strong>
            </div>
          </div>
        </div>

        {/* Update Rate Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
          <h2 className="text-lg font-bold text-[#173B35] mb-1">Update Commission Rate</h2>
          <p className="text-xs text-stone-500 mb-5">
            Changes will automatically apply to all upcoming customer booking checkouts.
          </p>

          <form onSubmit={handleUpdateRate} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-stone-700 font-bold mb-1.5">
                  New Rate (%)
                </label>
                <div className="relative">
                  <Percent size={15} className="absolute inset-y-0 left-3.5 my-auto text-stone-400" />
                  <input
                    type="number"
                    step="0.5"
                    min="1"
                    max="50"
                    value={newRateInput}
                    onChange={(e) => setNewRateInput(e.target.value)}
                    required
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-stone-200 text-stone-900 font-semibold focus:outline-none focus:ring-2 focus:ring-[#173B35]"
                    placeholder="e.g. 10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1.5">
                  Effective Date
                </label>
                <div className="relative">
                  <Calendar size={15} className="absolute inset-y-0 left-3.5 my-auto text-stone-400" />
                  <input
                    type="date"
                    value={newDateInput}
                    onChange={(e) => setNewDateInput(e.target.value)}
                    required
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-stone-200 text-stone-900 font-semibold focus:outline-none focus:ring-2 focus:ring-[#173B35]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-stone-700 font-bold mb-1.5">
                Reason / Internal Notes
              </label>
              <textarea
                rows={2}
                value={newNotesInput}
                onChange={(e) => setNewNotesInput(e.target.value)}
                placeholder="Explain the reason for this rate change (e.g. promotional holiday discount, operational subsidy)..."
                className="w-full p-3 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#173B35]"
              />
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-[11px] text-stone-400">
                Requires Super Admin level authorization
              </span>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#173B35] hover:bg-[#1f4c44] text-white font-bold text-xs flex items-center gap-2 shadow-sm transition-all"
              >
                <Save size={15} className="text-[#E9A34A]" />
                <span>Save New Rate</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Commission Breakdown This Month: 4 Cards */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#173B35]">
              Commission Breakdown (Current Month)
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Financial reconciliation across all completed transactions in Coimbatore
            </p>
          </div>
          <span className="text-xs font-bold text-[#173B35] bg-stone-100 px-3 py-1 rounded-lg">
            Nov 2026
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block mb-1">
              Total Bookings
            </span>
            <div className="text-2xl font-extrabold text-stone-900">1,284</div>
            <div className="text-[11px] text-stone-400 mt-1">100% verified completed</div>
          </div>

          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block mb-1">
              Total Booking Value (GMV)
            </span>
            <div className="text-2xl font-extrabold text-[#173B35]">₹12,84,560</div>
            <div className="text-[11px] text-emerald-600 font-semibold mt-1">+14.2% month-on-month</div>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block mb-1">
              Commission Earned (10%)
            </span>
            <div className="text-2xl font-black text-amber-900">₹1,28,456</div>
            <div className="text-[11px] text-amber-700 font-semibold mt-1">Platform gross revenue</div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 block mb-1">
              Worker Payouts (90%)
            </span>
            <div className="text-2xl font-black text-emerald-900">₹11,56,104</div>
            <div className="text-[11px] text-emerald-700 font-semibold mt-1">Directly disbursed to pros</div>
          </div>
        </div>
      </div>

      {/* Commission by Service Category Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-stone-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#173B35]">Commission by Service Category</h2>
            <p className="text-xs text-stone-500 mt-0.5">Category-level breakdown of platform revenue vs partner earnings</p>
          </div>
          <span className="text-xs font-mono text-stone-400">7 Active Categories</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50/80 border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500 font-bold">
                <th className="py-3 px-4">Service Category</th>
                <th className="py-3 px-4 text-center">Bookings</th>
                <th className="py-3 px-4 text-right">Gross GMV</th>
                <th className="py-3 px-4 text-center">Comm Rate</th>
                <th className="py-3 px-4 text-right">Commission Earned</th>
                <th className="py-3 px-4 text-right">Worker Payout</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs">
              {CATEGORY_BREAKDOWN.map((row) => (
                <tr key={row.category} className="hover:bg-stone-50/70 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-stone-900">
                    {row.category}
                  </td>
                  <td className="py-3.5 px-4 text-center font-extrabold text-stone-700">
                    {row.bookings}
                  </td>
                  <td className="py-3.5 px-4 text-right font-extrabold text-stone-800">
                    {formatCurrency(row.gmv)}
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#173B35]/10 text-[#173B35]">
                      {row.rate}%
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right font-black text-amber-700">
                    {formatCurrency(row.commission)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-black text-emerald-700">
                    {formatCurrency(row.payout)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-stone-50 border-t-2 border-stone-300 font-bold text-xs text-stone-900">
                <td className="py-3.5 px-4 font-black">TOTALS</td>
                <td className="py-3.5 px-4 text-center font-black">1,284</td>
                <td className="py-3.5 px-4 text-right font-black">₹12,84,560</td>
                <td className="py-3.5 px-4 text-center font-black">10% avg</td>
                <td className="py-3.5 px-4 text-right font-black text-amber-800">₹1,28,456</td>
                <td className="py-3.5 px-4 text-right font-black text-emerald-800">₹11,56,104</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-stone-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History size={18} className="text-[#E9A34A]" />
            <h2 className="text-lg font-bold text-[#173B35]">Commission Rate Change Log</h2>
          </div>
          <span className="text-xs text-stone-400">Audit trail</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50/80 border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500 font-bold">
                <th className="py-3 px-4">Date Changed</th>
                <th className="py-3 px-4 text-center">Old Rate</th>
                <th className="py-3 px-4 text-center">New Rate</th>
                <th className="py-3 px-4">Authorized By</th>
                <th className="py-3 px-4">Operational Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs">
              {history.map((h) => (
                <tr key={h.id} className="hover:bg-stone-50/70 transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-stone-700 whitespace-nowrap">
                    {h.dateChanged}
                  </td>
                  <td className="py-3.5 px-4 text-center font-bold text-stone-400">
                    {h.oldRate}%
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <span className="font-extrabold text-[#173B35] bg-[#E9A34A]/20 px-2 py-0.5 rounded">
                      {h.newRate}%
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-stone-800">
                    {h.changedBy}
                  </td>
                  <td className="py-3.5 px-4 text-stone-600 max-w-md">
                    {h.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

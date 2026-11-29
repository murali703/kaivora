'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Wallet,
  TrendingUp,
  Download,
  Building2,
  ArrowDownLeft,
} from 'lucide-react'

type PeriodType = 'week' | 'month' | 'all'

export default function WorkerEarningsPage() {
  const [period, setPeriod] = useState<PeriodType>('month')

  const periodData = {
    week: {
      total: '₹3,450',
      label: 'this week',
      payoutDate: 'Wednesday, Nov 27',
      nextPayout: '₹1,240',
      jobsCompleted: 8,
      avgPerJob: '₹431',
      commissionPaid: '₹383',
      growth: '+12%',
    },
    month: {
      total: '₹12,840',
      label: 'this month',
      payoutDate: 'Dec 1',
      nextPayout: '₹3,200',
      jobsCompleted: 28,
      avgPerJob: '₹458',
      commissionPaid: '₹1,427',
      growth: '+18%',
    },
    all: {
      total: '₹98,420',
      label: 'all time',
      payoutDate: 'Lifetime Payouts',
      nextPayout: '₹3,200',
      jobsCompleted: 215,
      avgPerJob: '₹457',
      commissionPaid: '₹10,935',
      growth: 'Over 8 months',
    },
  }

  const current = periodData[period]

  const transactions = [
    {
      id: 'tx-01',
      bookingNumber: 'KAI-2024-001234',
      service: 'Fan Installation',
      date: '20 Nov 2024, 11:30 AM',
      customerArea: 'RS Puram',
      amount: 349,
      commission: 35,
      net: 314,
    },
    {
      id: 'tx-02',
      bookingNumber: 'KAI-2024-001210',
      service: 'Double Fan Installation',
      date: '20 Nov 2024, 02:15 PM',
      customerArea: 'RS Puram',
      amount: 598,
      commission: 60,
      net: 538,
    },
    {
      id: 'tx-03',
      bookingNumber: 'KAI-2024-001198',
      service: 'MCB Tripping & Switchboard Fix',
      date: '18 Nov 2024, 10:45 AM',
      customerArea: 'Saibaba Colony',
      amount: 399,
      commission: 40,
      net: 359,
    },
    {
      id: 'tx-04',
      bookingNumber: 'KAI-2024-001156',
      service: 'Living Room Chandelier Fitting',
      date: '16 Nov 2024, 04:15 PM',
      customerArea: 'Gandhipuram',
      amount: 649,
      commission: 65,
      net: 584,
    },
    {
      id: 'tx-05',
      bookingNumber: 'KAI-2024-001120',
      service: 'Kitchen Exhaust Fan Replacement',
      date: '14 Nov 2024, 02:30 PM',
      customerArea: 'Peelamedu',
      amount: 299,
      commission: 30,
      net: 269,
    },
    {
      id: 'tx-06',
      bookingNumber: 'KAI-2024-001092',
      service: 'Full Home Electrical Inspection',
      date: '12 Nov 2024, 09:30 AM',
      customerArea: 'Race Course',
      amount: 899,
      commission: 90,
      net: 809,
    },
  ]

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-gray-900 tracking-tight">
            Earnings & Payouts
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Track income, platform commissions, and bank settlements
          </p>
        </div>
        <button
          onClick={() => alert('Earnings statement exported.')}
          className="p-2 rounded-xl bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs font-semibold flex items-center gap-1.5 shadow-sm transition"
        >
          <Download size={14} />
          <span className="hidden sm:inline">Export</span>
        </button>
      </div>

      {/* Period Selector Tabs */}
      <div className="bg-white p-1 rounded-2xl border border-gray-200 shadow-sm flex items-center">
        {(['week', 'month', 'all'] as PeriodType[]).map((p) => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${
              period === p
                ? 'bg-[#173B35] text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            {p === 'week' ? 'This Week' : p === 'month' ? 'This Month' : 'All Time'}
          </button>
        ))}
      </div>

      {/* Big Earning Card */}
      <section className="bg-gradient-to-br from-[#173B35] via-[#1f4e46] to-[#122e2a] text-white rounded-3xl p-5 shadow-lg space-y-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-44 h-44 bg-[#E9A34A]/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex items-start justify-between relative z-10">
          <div>
            <span className="text-xs font-semibold text-emerald-200/90 uppercase tracking-wider block">
              Total Earned ({current.label})
            </span>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black tracking-tight">
                {current.total}
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#E9A34A] text-white shadow-sm flex items-center gap-0.5">
                <TrendingUp size={11} /> {current.growth}
              </span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-[#E9A34A]">
            <Wallet size={20} />
          </div>
        </div>

        {/* Payout Info Bar */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs relative z-10">
          <div>
            <span className="text-white/70 block text-[11px]">Next Payout</span>
            <span className="font-bold text-white text-sm">
              {current.nextPayout} on {current.payoutDate}
            </span>
          </div>
          <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-white/10 text-emerald-100 font-medium text-[11px]">
            <Building2 size={13} className="text-[#E9A34A]" />
            <span>HDFC (•••• 4829)</span>
          </div>
        </div>
      </section>

      {/* Stats Grid: 3 metrics */}
      <section className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-sm">
          <span className="text-[11px] font-medium text-gray-500 block">
            Jobs Completed
          </span>
          <span className="text-xl font-black text-[#173B35] mt-1 block">
            {current.jobsCompleted}
          </span>
          <span className="text-[10px] text-emerald-600 font-semibold mt-0.5 block">
            100% Verified
          </span>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-sm">
          <span className="text-[11px] font-medium text-gray-500 block">
            Avg Earning / Job
          </span>
          <span className="text-xl font-black text-[#173B35] mt-1 block">
            {current.avgPerJob}
          </span>
          <span className="text-[10px] text-gray-400 mt-0.5 block">
            Per job net
          </span>
        </div>

        <div className="bg-white rounded-2xl p-3.5 border border-gray-100 shadow-sm">
          <span className="text-[11px] font-medium text-gray-500 block">
            Commission Paid
          </span>
          <span className="text-xl font-black text-rose-600 mt-1 block">
            {current.commissionPaid}
          </span>
          <span className="text-[10px] text-gray-400 mt-0.5 block">
            10% flat share
          </span>
        </div>
      </section>

      {/* Commission Rate: 10% info card */}
      <section className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-[#E9A34A] text-white flex items-center justify-center flex-shrink-0 font-bold text-sm shadow-sm">
          10%
        </div>
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-xs text-amber-950 uppercase tracking-wider">
              Transparent Commission Rate: 10%
            </h3>
            <span className="text-[10px] font-semibold bg-white px-2 py-0.2 rounded-full border border-amber-300 text-amber-800">
              Zero Hidden Charges
            </span>
          </div>
          <p className="text-xs text-amber-900/80 leading-relaxed">
            Unlike other platforms that deduct up to 25–30%, KAIVORA lets you take home <strong>90% of every booking amount</strong>. Payouts are transferred automatically to your linked HDFC Bank account every week.
          </p>
        </div>
      </section>

      {/* Transactions List */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-gray-900 tracking-tight">
            Recent Transactions
          </h2>
          <span className="text-xs text-gray-500">
            {transactions.length} records
          </span>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden divide-y divide-gray-100">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="p-3.5 hover:bg-gray-50 transition flex items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                  <ArrowDownLeft size={16} />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-gray-900">{tx.service}</span>
                  </div>
                  <p className="text-gray-500 text-[11px] mt-0.5">
                    {tx.customerArea} • {tx.date}
                  </p>
                  <span className="font-mono text-[10px] text-gray-400">
                    #{tx.bookingNumber}
                  </span>
                </div>
              </div>

              {/* Amount, Commission, Net Earning */}
              <div className="text-right flex-shrink-0">
                <span className="text-sm font-black text-emerald-700 block">
                  +₹{tx.net}
                </span>
                <span className="text-[10px] text-gray-400 block">
                  Gross: ₹{tx.amount}
                </span>
                <span className="text-[10px] text-rose-500 block">
                  Fee: -₹{tx.commission}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

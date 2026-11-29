'use client'

import { useState, useMemo } from 'react'
import {
  CreditCard, ArrowUpRight, ArrowDownRight, Search, Filter,
  Download, CheckCircle2, Clock, AlertTriangle, RefreshCw,
  Wallet, DollarSign, Check, X, Shield
} from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface TransactionRecord {
  id: string
  bookingId: string
  customerName: string
  workerName: string
  grossAmount: number
  platformFee: number // 15%
  workerPayout: number // 85%
  method: 'UPI (GPay)' | 'UPI (PhonePe)' | 'Credit Card' | 'Cash on Delivery'
  status: 'settled' | 'processing' | 'refunded'
  date: string
}

const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'TXN-94821',
    bookingId: 'BKG-2026-1042',
    customerName: 'Priya Sundaram',
    workerName: 'Lakshmi Narayanan',
    grossAmount: 1899,
    platformFee: 285,
    workerPayout: 1614,
    method: 'UPI (GPay)',
    status: 'settled',
    date: 'Today, 09:12 AM',
  },
  {
    id: 'TXN-94820',
    bookingId: 'BKG-2026-1041',
    customerName: 'Anand Kumar',
    workerName: 'Muruganandam K',
    grossAmount: 799,
    platformFee: 120,
    workerPayout: 679,
    method: 'UPI (PhonePe)',
    status: 'settled',
    date: 'Today, 08:45 AM',
  },
  {
    id: 'TXN-94819',
    bookingId: 'BKG-2026-1039',
    customerName: 'Rajesh Kannan',
    workerName: 'Selvaraj M',
    grossAmount: 549,
    platformFee: 82,
    workerPayout: 467,
    method: 'Cash on Delivery',
    status: 'settled',
    date: 'Today, 07:30 AM',
  },
  {
    id: 'TXN-94818',
    bookingId: 'BKG-2026-1040',
    customerName: 'Divya Bharathi',
    workerName: 'Karthik Subramanian',
    grossAmount: 499,
    platformFee: 75,
    workerPayout: 424,
    method: 'UPI (GPay)',
    status: 'processing',
    date: 'Today, 06:15 AM',
  },
  {
    id: 'TXN-94817',
    bookingId: 'BKG-2026-1037',
    customerName: 'Kavitha R',
    workerName: 'Lakshmi Narayanan',
    grossAmount: 1299,
    platformFee: 0,
    workerPayout: 0,
    method: 'Credit Card',
    status: 'refunded',
    date: '23 Nov 2026',
  },
  {
    id: 'TXN-94816',
    bookingId: 'BKG-2026-1038',
    customerName: 'Meenakshi Sundaram',
    workerName: 'Saravanan R',
    grossAmount: 899,
    platformFee: 135,
    workerPayout: 764,
    method: 'UPI (PhonePe)',
    status: 'settled',
    date: '23 Nov 2026',
  },
  {
    id: 'TXN-94815',
    bookingId: 'BKG-2026-1036',
    customerName: 'Venkatesh S',
    workerName: 'Karthik Subramanian',
    grossAmount: 650,
    platformFee: 98,
    workerPayout: 552,
    method: 'UPI (GPay)',
    status: 'settled',
    date: '23 Nov 2026',
  },
]

export default function PaymentsPage() {
  const [transactions, setTransactions] = useState<TransactionRecord[]>(INITIAL_TRANSACTIONS)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [methodFilter, setMethodFilter] = useState('all')
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  const handleBatchPayout = () => {
    showToast('Batch IMPS/UPI Payout of ₹3,42,800 initiated to 142 Coimbatore service partners.')
  }

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      const matchesSearch =
        t.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.bookingId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.workerName.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesStatus = statusFilter === 'all' || t.status === statusFilter
      const matchesMethod = methodFilter === 'all' || t.method.includes(methodFilter)

      return matchesSearch && matchesStatus && matchesMethod
    })
  }, [transactions, searchQuery, statusFilter, methodFilter])

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Toast */}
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
            Payments & Payouts
          </h1>
          <p className="text-stone-500 text-sm mt-0.5">
            Track gross merchandise value (GMV), 15% platform commissions, and partner payouts
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => showToast('Exporting Tamil Nadu Financial Statement (CSV)...')}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-stone-700 text-xs font-semibold hover:bg-stone-50 transition-all shadow-xs"
          >
            <Download size={14} className="text-stone-500" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handleBatchPayout}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#173B35] text-white text-xs font-bold hover:bg-[#1f4c44] transition-all shadow-xs"
          >
            <Wallet size={15} className="text-[#E9A34A]" />
            <span>Initiate Daily Partner Payouts</span>
          </button>
        </div>
      </div>

      {/* Financial KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-semibold">Total GMV (All Time)</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-xs">
              ₹
            </div>
          </div>
          <div className="text-2xl font-black text-stone-900">₹1,48,20,500</div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <ArrowUpRight size={13} />
            <span>+14.8% vs last month</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-semibold">Kaivora Revenue (15%)</span>
            <div className="w-8 h-8 rounded-xl bg-[#173B35]/10 text-[#173B35] flex items-center justify-center font-bold text-xs">
              %
            </div>
          </div>
          <div className="text-2xl font-black text-[#173B35]">₹22,23,075</div>
          <div className="text-[11px] text-stone-400 mt-1">Net platform commission</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-semibold">Partner Payouts Disbursed</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs">
              <CheckCircle2 size={16} />
            </div>
          </div>
          <div className="text-2xl font-black text-stone-900">₹1,25,97,425</div>
          <div className="text-[11px] text-stone-400 mt-1">Direct to Coimbatore bank accounts</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-semibold">Pending Daily Payout</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-xs">
              <Clock size={16} />
            </div>
          </div>
          <div className="text-2xl font-black text-amber-600">₹3,42,800</div>
          <div className="text-[11px] text-stone-400 mt-1">142 verified jobs ready for settlement</div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={16} className="absolute inset-y-0 left-3.5 my-auto text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by transaction ID, booking ID, customer or partner..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50/50 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:bg-white transition-all"
          />
        </div>

        {/* Dropdowns */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200 text-xs font-medium text-stone-700">
            <Filter size={13} className="text-stone-400" />
            <span>Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent font-semibold text-[#173B35] focus:outline-none cursor-pointer"
            >
              <option value="all">All</option>
              <option value="settled">Settled</option>
              <option value="processing">Processing</option>
              <option value="refunded">Refunded</option>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200 text-xs font-medium text-stone-700">
            <CreditCard size={13} className="text-stone-400" />
            <span>Payment Method:</span>
            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="bg-transparent font-semibold text-[#173B35] focus:outline-none cursor-pointer"
            >
              <option value="all">All Methods</option>
              <option value="UPI">UPI (GPay / PhonePe)</option>
              <option value="Credit Card">Credit / Debit Card</option>
              <option value="Cash">Cash on Delivery</option>
            </select>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50/80 border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500 font-bold">
                <th className="py-3.5 px-4">Transaction ID</th>
                <th className="py-3.5 px-4">Booking Ref</th>
                <th className="py-3.5 px-4">Customer & Partner</th>
                <th className="py-3.5 px-4">Method</th>
                <th className="py-3.5 px-4 text-right">Gross (Customer)</th>
                <th className="py-3.5 px-4 text-right">Kaivora (15%)</th>
                <th className="py-3.5 px-4 text-right">Partner (85%)</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-stone-400">
                    No transactions match your search criteria.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((txn) => (
                  <tr key={txn.id} className="hover:bg-stone-50/70 transition-colors">
                    {/* ID */}
                    <td className="py-3.5 px-4 font-mono font-bold text-stone-700">
                      {txn.id}
                    </td>

                    {/* Booking ID */}
                    <td className="py-3.5 px-4 font-mono text-[11px] text-stone-500">
                      {txn.bookingId}
                    </td>

                    {/* Parties */}
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-stone-800">{txn.customerName}</div>
                      <div className="text-[11px] text-stone-400">Worker: {txn.workerName}</div>
                    </td>

                    {/* Method */}
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2.5 py-1 rounded-md bg-stone-100 text-stone-700 font-medium text-[11px]">
                        {txn.method}
                      </span>
                    </td>

                    {/* Gross */}
                    <td className="py-3.5 px-4 text-right font-bold text-stone-900">
                      {formatCurrency(txn.grossAmount)}
                    </td>

                    {/* Kaivora Fee */}
                    <td className="py-3.5 px-4 text-right font-semibold text-[#173B35]">
                      {txn.platformFee > 0 ? formatCurrency(txn.platformFee) : '—'}
                    </td>

                    {/* Partner Payout */}
                    <td className="py-3.5 px-4 text-right font-bold text-emerald-700">
                      {txn.workerPayout > 0 ? formatCurrency(txn.workerPayout) : '—'}
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4 text-center">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          txn.status === 'settled'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : txn.status === 'processing'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-stone-200 text-stone-700'
                        }`}
                      >
                        {txn.status}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="py-3.5 px-4 text-right text-stone-500 whitespace-nowrap text-[11px]">
                      {txn.date}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-50/50 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <div>
            Showing <strong className="text-stone-800">{filteredTransactions.length}</strong> transactions
          </div>
          <div>All transactions processed via RBI-compliant payment gateways</div>
        </div>
      </div>
    </div>
  )
}

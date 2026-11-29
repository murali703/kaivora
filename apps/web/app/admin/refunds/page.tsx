'use client'

import { useState } from 'react'
import {
  RefreshCw, CheckCircle2, XCircle, Clock, Search,
  Filter, Eye, IndianRupee, AlertCircle, X, Check,
  ChevronDown, ShieldCheck, ArrowRight, User
} from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'

type RefundStatus = 'Pending' | 'Approved' | 'Rejected'

interface RefundRequest {
  id: string
  bookingRef: string
  customerName: string
  customerPhone: string
  amount: number
  reason: string
  status: RefundStatus
  dateRequested: string
  processedBy: string
  notes?: string
  customerComment: string
  serviceName: string
  workerName: string
  paymentMethod: string
}

const INITIAL_REFUNDS: RefundRequest[] = [
  {
    id: 'REF-2024-001',
    bookingRef: 'KAI-2024-001244',
    customerName: 'Divya Meenakshi',
    customerPhone: '+91 98421 99887',
    amount: 199,
    reason: 'Worker no-show',
    status: 'Pending',
    dateRequested: '2026-11-25',
    processedBy: 'Unassigned',
    customerComment: 'Waited over an hour for switchboard electrician. Worker did not answer phone calls.',
    serviceName: 'Switch Board Repair',
    workerName: 'Pending Auto-Reassign',
    paymentMethod: 'UPI (Google Pay)',
  },
  {
    id: 'REF-2024-002',
    bookingRef: 'KAI-2024-001239',
    customerName: 'Anandhi Raman',
    customerPhone: '+91 94433 99887',
    amount: 698,
    reason: 'Duplicate payment',
    status: 'Approved',
    dateRequested: '2026-11-24',
    processedBy: 'Finance Pooja',
    notes: 'Duplicate Razorpay charge verified against merchant webhook log. Refunded to card.',
    customerComment: 'Charged twice during checkout glitch.',
    serviceName: 'Circuit Breaker Upgrade',
    workerName: 'Rajan K.',
    paymentMethod: 'Credit Card (HDFC)',
  },
  {
    id: 'REF-2024-003',
    bookingRef: 'KAI-2024-001246',
    customerName: 'Suresh Babu',
    customerPhone: '+91 98421 11223',
    amount: 1499,
    reason: 'Work quality issue',
    status: 'Pending',
    dateRequested: '2026-11-25',
    processedBy: 'Admin Vignesh',
    customerComment: 'AC stopped cooling within 2 hours of technician gas refill.',
    serviceName: 'AC Gas Refill & Servicing',
    workerName: 'Prakash T.',
    paymentMethod: 'UPI (PhonePe)',
  },
  {
    id: 'REF-2024-004',
    bookingRef: 'KAI-2024-001222',
    customerName: 'Manoj Kumar',
    customerPhone: '+91 97891 66554',
    amount: 349,
    reason: 'Cancelled before arrival',
    status: 'Approved',
    dateRequested: '2026-11-23',
    processedBy: 'Auto-Refund',
    notes: 'Cancelled within 10-minute free window.',
    customerComment: 'Had to step out for an urgent medical emergency.',
    serviceName: 'Ceiling Fan Installation',
    workerName: 'Murugan S.',
    paymentMethod: 'Kaivora Wallet',
  },
  {
    id: 'REF-2024-005',
    bookingRef: 'KAI-2024-001218',
    customerName: 'Lakshmi Priya',
    customerPhone: '+91 94870 55443',
    amount: 899,
    reason: 'Work quality issue',
    status: 'Rejected',
    dateRequested: '2026-11-22',
    processedBy: 'Admin Pooja',
    notes: 'Worker performed a free warranty revisit and rectified the cabinet alignment.',
    customerComment: 'Kitchen shelf was slightly tilted.',
    serviceName: 'Cabinet Hinges & Repair',
    workerName: 'Anbu R.',
    paymentMethod: 'NetBanking (SBI)',
  },
  {
    id: 'REF-2024-006',
    bookingRef: 'KAI-2024-001211',
    customerName: 'Sundar Rajan',
    customerPhone: '+91 98940 33221',
    amount: 499,
    reason: 'Worker no-show',
    status: 'Approved',
    dateRequested: '2026-11-21',
    processedBy: 'Admin Vignesh',
    notes: 'Partner vehicle broke down in heavy rain. Full refund credited.',
    customerComment: 'Partner called to say bike broke down, asked to cancel.',
    serviceName: 'Tap Leakage Repair',
    workerName: 'Senthil V.',
    paymentMethod: 'UPI (Paytm)',
  },
  {
    id: 'REF-2024-007',
    bookingRef: 'KAI-2024-001205',
    customerName: 'Nithya S.',
    customerPhone: '+91 93602 88776',
    amount: 1299,
    reason: 'Work quality issue',
    status: 'Pending',
    dateRequested: '2026-11-25',
    processedBy: 'Unassigned',
    customerComment: 'Deep cleaning was rushed; balcony and kitchen exhaust fan were untouched.',
    serviceName: 'Full Home Deep Cleaning',
    workerName: 'Selvam R.',
    paymentMethod: 'Debit Card (ICICI)',
  },
  {
    id: 'REF-2024-008',
    bookingRef: 'KAI-2024-001192',
    customerName: 'Balamurugan G.',
    customerPhone: '+91 94422 11335',
    amount: 599,
    reason: 'Duplicate payment',
    status: 'Approved',
    dateRequested: '2026-11-19',
    processedBy: 'Finance Team',
    notes: 'Confirmed dual payment gateway callback received.',
    customerComment: 'Double debit for water motor wiring.',
    serviceName: 'Motor Starter Replacement',
    workerName: 'Karthik M.',
    paymentMethod: 'UPI (Google Pay)',
  },
  {
    id: 'REF-2024-009',
    bookingRef: 'KAI-2024-001185',
    customerName: 'Chitra Selvan',
    customerPhone: '+91 97864 44556',
    amount: 749,
    reason: 'Wrong service ordered',
    status: 'Rejected',
    dateRequested: '2026-11-18',
    processedBy: 'Support Team',
    notes: 'Customer allowed partner to complete painting work and requested refund post completion.',
    customerComment: 'Wanted primer only but selected exterior emulsion.',
    serviceName: 'Wall Touchup & Painting',
    workerName: 'Ramesh B.',
    paymentMethod: 'Credit Card (Axis)',
  },
  {
    id: 'REF-2024-010',
    bookingRef: 'KAI-2024-001170',
    customerName: 'Harish Kumar',
    customerPhone: '+91 98425 22110',
    amount: 1150,
    reason: 'Work quality issue',
    status: 'Approved',
    dateRequested: '2026-11-16',
    processedBy: 'Admin Vignesh',
    notes: 'Washing machine PCB damaged by uncertified external technician prior to Kaivora arrival.',
    customerComment: 'Machine spin drum not functioning properly.',
    serviceName: 'Washing Machine Drum Overhaul',
    workerName: 'Dinesh P.',
    paymentMethod: 'UPI (PhonePe)',
  },
]

export default function RefundsPage() {
  const [refunds, setRefunds] = useState<RefundRequest[]>(INITIAL_REFUNDS)
  const [statusFilter, setStatusFilter] = useState<'All' | RefundStatus>('All')
  const [reasonFilter, setReasonFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRefund, setSelectedRefund] = useState<RefundRequest | null>(null)
  const [adminNotes, setAdminNotes] = useState('')
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  const handleUpdateStatus = (id: string, newStatus: RefundStatus) => {
    setRefunds((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const updated = {
            ...r,
            status: newStatus,
            processedBy: 'Admin (You)',
            notes: adminNotes || (newStatus === 'Approved' ? 'Refund approved by administrator.' : 'Refund rejected after review.'),
          }
          if (selectedRefund?.id === id) {
            setSelectedRefund(updated)
          }
          return updated
        }
        return r
      })
    )
    setAdminNotes('')
    showToast(`Refund ${id} marked as ${newStatus}.`)
  }

  const filteredRefunds = refunds.filter((r) => {
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter
    const matchesReason = reasonFilter === 'All' || r.reason === reasonFilter
    const q = searchQuery.toLowerCase()
    const matchesSearch =
      r.id.toLowerCase().includes(q) ||
      r.bookingRef.toLowerCase().includes(q) ||
      r.customerName.toLowerCase().includes(q) ||
      r.workerName.toLowerCase().includes(q) ||
      r.reason.toLowerCase().includes(q)
    return matchesStatus && matchesReason && matchesSearch
  })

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
            Refund Management
          </h1>
          <p className="text-stone-500 text-sm mt-0.5">
            Process reversals, audit dispute claims and manage merchant gateway chargebacks
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-stone-700 bg-white px-3.5 py-2 rounded-xl border border-stone-200 shadow-sm">
          <ShieldCheck size={16} className="text-[#173B35]" />
          <span>Kaivora Guarantee Protected</span>
        </div>
      </div>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          onClick={() => setStatusFilter('Pending')}
          className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm cursor-pointer hover:border-amber-400 transition-all"
        >
          <div className="flex items-center justify-between text-stone-500 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider">Pending</span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
          </div>
          <div className="text-3xl font-black text-amber-600">3</div>
          <div className="text-[11px] text-stone-400 mt-1">Requires admin approval</div>
        </div>

        <div
          onClick={() => setStatusFilter('Approved')}
          className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm cursor-pointer hover:border-emerald-400 transition-all"
        >
          <div className="flex items-center justify-between text-stone-500 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider">Approved</span>
            <CheckCircle2 size={16} className="text-emerald-600" />
          </div>
          <div className="text-3xl font-black text-emerald-700">28</div>
          <div className="text-[11px] text-stone-400 mt-1">Credited back to source</div>
        </div>

        <div
          onClick={() => setStatusFilter('Rejected')}
          className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm cursor-pointer hover:border-red-400 transition-all"
        >
          <div className="flex items-center justify-between text-stone-500 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider">Rejected</span>
            <XCircle size={16} className="text-red-500" />
          </div>
          <div className="text-3xl font-black text-red-600">5</div>
          <div className="text-[11px] text-stone-400 mt-1">Warranty re-serviced / denied</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider">Total Refunded</span>
            <IndianRupee size={16} className="text-stone-700" />
          </div>
          <div className="text-3xl font-black text-[#173B35]">₹14,350</div>
          <div className="text-[11px] text-stone-400 mt-1">Current month total</div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Tabs */}
          <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-xl">
            {(['All', 'Pending', 'Approved', 'Rejected'] as ('All' | RefundStatus)[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  statusFilter === tab
                    ? 'bg-[#173B35] text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Reason Filter Dropdown */}
          <div className="flex items-center gap-1.5 bg-stone-50 px-3 py-1.5 rounded-xl border border-stone-200 text-xs font-semibold text-stone-700">
            <span className="text-stone-400">Reason:</span>
            <select
              value={reasonFilter}
              onChange={(e) => setReasonFilter(e.target.value)}
              className="bg-transparent font-bold text-[#173B35] focus:outline-none cursor-pointer"
            >
              <option value="All">All Reasons</option>
              <option value="Worker no-show">Worker no-show</option>
              <option value="Work quality issue">Work quality issue</option>
              <option value="Duplicate payment">Duplicate payment</option>
              <option value="Cancelled before arrival">Cancelled before arrival</option>
              <option value="Wrong service ordered">Wrong service ordered</option>
            </select>
          </div>
        </div>

        {/* Search */}
        <div className="relative min-w-[280px]">
          <Search size={16} className="absolute inset-y-0 left-3.5 my-auto text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search request #, booking, customer..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-200 bg-stone-50 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Refund Request Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50/80 border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500 font-bold">
                <th className="py-3.5 px-4">Request #</th>
                <th className="py-3.5 px-4">Booking #</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4 text-right">Amount</th>
                <th className="py-3.5 px-4">Reason</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4">Date Requested</th>
                <th className="py-3.5 px-4">Processed By</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs">
              {filteredRefunds.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-10 text-center text-stone-400">
                    No refund requests found.
                  </td>
                </tr>
              ) : (
                filteredRefunds.map((ref) => (
                  <tr key={ref.id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#173B35]">
                      {ref.id}
                    </td>

                    <td className="py-3.5 px-4 font-mono text-[11px] text-stone-600 whitespace-nowrap">
                      {ref.bookingRef}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-bold text-stone-900">{ref.customerName}</div>
                      <div className="text-[10px] text-stone-400">{ref.customerPhone}</div>
                    </td>

                    <td className="py-3.5 px-4 text-right font-black text-[#173B35] whitespace-nowrap">
                      {formatCurrency(ref.amount)}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-stone-100 text-stone-700">
                        {ref.reason}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          ref.status === 'Pending'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : ref.status === 'Approved'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}
                      >
                        {ref.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-stone-500 whitespace-nowrap">
                      {formatDate(ref.dateRequested)}
                    </td>

                    <td className="py-3.5 px-4 text-stone-700 font-medium">
                      {ref.processedBy}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedRefund(ref)}
                        className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-[#173B35] hover:text-white text-[#173B35] font-semibold text-xs transition-colors"
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Panel Modal */}
      {selectedRefund && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-stone-200 relative animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            {/* Close */}
            <button
              onClick={() => setSelectedRefund(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100"
            >
              <X size={18} />
            </button>

            <div className="border-b border-stone-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-[#173B35]">
                  {selectedRefund.id}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    selectedRefund.status === 'Pending'
                      ? 'bg-amber-100 text-amber-800'
                      : selectedRefund.status === 'Approved'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {selectedRefund.status}
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#173B35] mt-1">
                Refund Request Details
              </h2>
            </div>

            {/* Refund Amount Banner */}
            <div className="my-4 p-4 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-between">
              <div>
                <span className="text-xs text-stone-500 font-semibold block">Requested Refund Sum</span>
                <div className="text-2xl font-black text-[#173B35]">
                  {formatCurrency(selectedRefund.amount)}
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-stone-500 font-semibold block">Original Payment</span>
                <span className="text-xs font-bold text-stone-700">{selectedRefund.paymentMethod}</span>
              </div>
            </div>

            {/* Booking Details Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs mb-4">
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                <span className="text-stone-400 block mb-0.5">Booking Reference</span>
                <div className="font-mono font-bold text-stone-900">{selectedRefund.bookingRef}</div>
                <div className="text-stone-500 mt-0.5">{selectedRefund.serviceName}</div>
              </div>

              <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                <span className="text-stone-400 block mb-0.5">Assigned Worker</span>
                <div className="font-bold text-stone-900">{selectedRefund.workerName}</div>
                <div className="text-stone-500 mt-0.5">Service Partner</div>
              </div>

              <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                <span className="text-stone-400 block mb-0.5">Customer</span>
                <div className="font-bold text-stone-900">{selectedRefund.customerName}</div>
                <div className="text-stone-500 mt-0.5">{selectedRefund.customerPhone}</div>
              </div>

              <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                <span className="text-stone-400 block mb-0.5">Date Requested</span>
                <div className="font-bold text-stone-900">{formatDate(selectedRefund.dateRequested)}</div>
                <div className="text-stone-500 mt-0.5">Processed: {selectedRefund.processedBy}</div>
              </div>
            </div>

            {/* Customer Reason and Comments */}
            <div className="space-y-2 mb-4 text-xs">
              <div className="font-bold text-stone-700">Reason Category: <span className="text-[#173B35] font-extrabold">{selectedRefund.reason}</span></div>
              <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/60 text-stone-800">
                <span className="font-bold text-amber-950 block mb-1">Customer Statement:</span>
                "{selectedRefund.customerComment}"
              </div>
            </div>

            {/* Existing Notes */}
            {selectedRefund.notes && (
              <div className="p-3 rounded-xl bg-stone-100 border border-stone-200 text-xs text-stone-700 mb-4">
                <span className="font-bold block mb-0.5">Auditor Notes:</span>
                {selectedRefund.notes}
              </div>
            )}

            {/* Review Notes Input */}
            {selectedRefund.status === 'Pending' && (
              <div className="space-y-1.5 mb-5 text-xs">
                <label className="font-bold text-stone-700 block">
                  Add Decision Notes (Mandatory for rejection)
                </label>
                <textarea
                  rows={2}
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Enter verification remarks, reason for approval/rejection..."
                  className="w-full p-2.5 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#173B35]"
                />
              </div>
            )}

            {/* Actions */}
            <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
              <button
                onClick={() => setSelectedRefund(null)}
                className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-600 text-xs font-semibold"
              >
                Close
              </button>

              {selectedRefund.status === 'Pending' ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleUpdateStatus(selectedRefund.id, 'Rejected')}
                    className="px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs"
                  >
                    Reject Refund
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedRefund.id, 'Approved')}
                    className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                  >
                    Approve & Disburse (₹{selectedRefund.amount})
                  </button>
                </div>
              ) : (
                <span className="text-xs text-stone-400 font-medium">
                  Status locked as {selectedRefund.status}
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

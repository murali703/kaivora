'use client'

import { useState } from 'react'
import {
  AlertTriangle, CheckCircle2, Clock, ShieldAlert, Search,
  Filter, Eye, ArrowRight, UserCheck, MessageSquare, DollarSign,
  Camera, X, Check, ChevronRight, User, Phone, RefreshCw, Send
} from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'

type ComplaintType = 'Quality' | 'Unprofessional' | 'Payment' | 'Other'
type ComplaintStatus = 'Open' | 'In Review' | 'Resolved' | 'Escalated'

interface ComplaintItem {
  id: string
  type: ComplaintType
  bookingRef: string
  customerName: string
  customerPhone: string
  workerName: string
  workerPhone: string
  serviceCategory: string
  status: ComplaintStatus
  dateFiled: string
  assignedTo: string
  title: string
  description: string
  photosCount: number
  timeline: { time: string; actor: string; message: string }[]
}

const INITIAL_COMPLAINTS: ComplaintItem[] = [
  {
    id: 'CMP-2024-001',
    type: 'Quality',
    bookingRef: 'KAI-2024-001246',
    customerName: 'Suresh Babu',
    customerPhone: '+91 98421 11223',
    workerName: 'Prakash T.',
    workerPhone: '+91 94432 55667',
    serviceCategory: 'AC Service & Repair',
    status: 'Open',
    dateFiled: '2026-11-25',
    assignedTo: 'Admin Pooja',
    title: 'AC blowing warm air 2 hours after gas refill marked complete',
    description: 'The technician charged ₹1,499 for full gas refill and copper leak check. Just two hours later, the unit stopped cooling completely and error code E4 flashed on the indoor display.',
    photosCount: 2,
    timeline: [
      { time: '10:30 AM, 25 Nov', actor: 'Suresh Babu (Customer)', message: 'Complaint registered via Kaivora app with 2 photos of AC error code.' },
      { time: '11:15 AM, 25 Nov', actor: 'Admin Pooja', message: 'Assigned complaint to self. Contacted worker Prakash T. for explanation.' },
    ],
  },
  {
    id: 'CMP-2024-002',
    type: 'Unprofessional',
    bookingRef: 'KAI-2024-001242',
    customerName: 'Meena Soundar',
    customerPhone: '+91 97890 33445',
    workerName: 'Murugan S.',
    workerPhone: '+91 98423 77889',
    serviceCategory: 'Plumbing',
    status: 'In Review',
    dateFiled: '2026-11-24',
    assignedTo: 'Admin Vignesh',
    title: 'Worker arrived 50 mins late without prior phone call',
    description: 'Booking was confirmed for 2:00 PM slot. The plumber showed up at 2:50 PM without any update or picking up my calls. When asked, he was rude and dismissive.',
    photosCount: 0,
    timeline: [
      { time: '03:15 PM, 24 Nov', actor: 'Meena Soundar', message: 'Complaint filed regarding delay and attitude.' },
      { time: '04:00 PM, 24 Nov', actor: 'Admin Vignesh', message: 'Reviewing partner GPS track log. Confirmed delay.' },
    ],
  },
  {
    id: 'CMP-2024-003',
    type: 'Payment',
    bookingRef: 'KAI-2024-001239',
    customerName: 'Anandhi Raman',
    customerPhone: '+91 94433 99887',
    workerName: 'Rajan K.',
    workerPhone: '+91 93601 22334',
    serviceCategory: 'Electrician',
    status: 'Escalated',
    dateFiled: '2026-11-24',
    assignedTo: 'Finance Team',
    title: 'Double charged for electrical switchboard replacement via UPI',
    description: 'UPI transaction timed out on first attempt so I retried. Bank debited ₹698 twice (Ref: HDFC-0912 and HDFC-0913). App only recorded one payment receipt.',
    photosCount: 1,
    timeline: [
      { time: '05:30 PM, 24 Nov', actor: 'Anandhi Raman', message: 'Bank statement screenshot uploaded showing duplicate debit.' },
      { time: '06:00 PM, 24 Nov', actor: 'Admin Pooja', message: 'Escalated to Razorpay gateway reconciliation queue.' },
    ],
  },
  {
    id: 'CMP-2024-004',
    type: 'Quality',
    bookingRef: 'KAI-2024-001235',
    customerName: 'Karthik Raja',
    customerPhone: '+91 98941 77665',
    workerName: 'Selvam R.',
    workerPhone: '+91 97892 44332',
    serviceCategory: 'Cleaning',
    status: 'Open',
    dateFiled: '2026-11-25',
    assignedTo: 'Unassigned',
    title: 'Floor tiles stained with harsh chemical during deep bathroom wash',
    description: 'Strong acid-based descaler was applied to Italian marble border without spot-testing, causing white discoloration rings near the shower partition.',
    photosCount: 3,
    timeline: [
      { time: '08:45 AM, 25 Nov', actor: 'Karthik Raja', message: 'Reported chemical discoloration on bathroom tiles with 3 photos.' },
    ],
  },
  {
    id: 'CMP-2024-005',
    type: 'Unprofessional',
    bookingRef: 'KAI-2024-001228',
    customerName: 'Venkatesh Prasad',
    customerPhone: '+91 94862 11009',
    workerName: 'Dinesh P.',
    workerPhone: '+91 99440 88776',
    serviceCategory: 'Appliance Repair',
    status: 'In Review',
    dateFiled: '2026-11-23',
    assignedTo: 'Admin Pooja',
    title: 'Worker demanded extra ₹300 cash beyond app invoice',
    description: 'Technician claimed washing machine inlet valve was out-of-warranty and insisted on immediate direct cash payment instead of adding through the official Kaivora add-on bill.',
    photosCount: 0,
    timeline: [
      { time: '02:00 PM, 23 Nov', actor: 'Venkatesh Prasad', message: 'Filed off-platform cash extortion complaint.' },
      { time: '04:30 PM, 23 Nov', actor: 'Admin Pooja', message: 'Issued formal audit inquiry notice to worker Dinesh P.' },
    ],
  },
  {
    id: 'CMP-2024-006',
    type: 'Quality',
    bookingRef: 'KAI-2024-001220',
    customerName: 'Gayathri Devi',
    customerPhone: '+91 98430 44556',
    workerName: 'Senthil V.',
    workerPhone: '+91 93612 33445',
    serviceCategory: 'Plumbing',
    status: 'Open',
    dateFiled: '2026-11-25',
    assignedTo: 'Unassigned',
    title: 'Kitchen sink drain leaking again after pipe replacement',
    description: 'S-trap replaced yesterday evening began dripping profusely inside the under-sink cabinet overnight, causing minor water soak to cabinet plywood.',
    photosCount: 2,
    timeline: [
      { time: '09:00 AM, 25 Nov', actor: 'Gayathri Devi', message: 'Complaint registered under 30-day service warranty.' },
    ],
  },
  {
    id: 'CMP-2024-007',
    type: 'Payment',
    bookingRef: 'KAI-2024-001215',
    customerName: 'Balaji S.',
    customerPhone: '+91 99431 22334',
    workerName: 'Anbu R.',
    workerPhone: '+91 94425 66778',
    serviceCategory: 'Carpentry',
    status: 'Resolved',
    dateFiled: '2026-11-22',
    assignedTo: 'Admin Vignesh',
    title: 'Promo coupon KAIVORA50 was not deducted during checkout',
    description: 'Customer entered valid first-booking code but billed full ₹899 instead of ₹849. Kaivora wallet credited with ₹50 difference.',
    photosCount: 1,
    timeline: [
      { time: '11:00 AM, 22 Nov', actor: 'Balaji S.', message: 'Complaint filed.' },
      { time: '11:45 AM, 22 Nov', actor: 'Admin Vignesh', message: 'Verified promo eligibility. Processed ₹50 Kaivora Cash credit.' },
      { time: '12:00 PM, 22 Nov', actor: 'System', message: 'Case closed as Resolved.' },
    ],
  },
  {
    id: 'CMP-2024-008',
    type: 'Other',
    bookingRef: 'KAI-2024-001210',
    customerName: 'Revathi K.',
    customerPhone: '+91 97901 88990',
    workerName: 'Vijay K.',
    workerPhone: '+91 98428 11229',
    serviceCategory: 'AC Service & Repair',
    status: 'Resolved',
    dateFiled: '2026-11-21',
    assignedTo: 'Support Team',
    title: 'Worker forgot pressure gauge meter kit on my balcony',
    description: 'Partner left heavy yellow test kit on balcony ledge. Customer requested partner to collect before evening.',
    photosCount: 1,
    timeline: [
      { time: '04:00 PM, 21 Nov', actor: 'Revathi K.', message: 'Notification received.' },
      { time: '04:20 PM, 21 Nov', actor: 'Support Team', message: 'Contacted Vijay K. Picked up tool at 5:30 PM.' },
    ],
  },
  {
    id: 'CMP-2024-009',
    type: 'Unprofessional',
    bookingRef: 'KAI-2024-001204',
    customerName: 'Praveen Kumar',
    customerPhone: '+91 98947 55443',
    workerName: 'Ramesh B.',
    workerPhone: '+91 93605 44332',
    serviceCategory: 'Painting',
    status: 'Escalated',
    dateFiled: '2026-11-23',
    assignedTo: 'Admin Pooja',
    title: 'Worker cancelled booking at the last minute citing rain',
    description: 'Booked interior wall touchup for Monday 10 AM. Worker unilaterally marked job cancelled without attending or offering reschedule.',
    photosCount: 0,
    timeline: [
      { time: '10:15 AM, 23 Nov', actor: 'Praveen Kumar', message: 'Severe inconvenience reported.' },
      { time: '11:00 AM, 23 Nov', actor: 'Admin Pooja', message: 'Worker penalty fine of ₹200 applied to wallet.' },
    ],
  },
  {
    id: 'CMP-2024-010',
    type: 'Quality',
    bookingRef: 'KAI-2024-001198',
    customerName: 'Shanthi Narayanan',
    customerPhone: '+91 94438 77665',
    workerName: 'Dinesh P.',
    workerPhone: '+91 99440 88776',
    serviceCategory: 'Appliance Repair',
    status: 'Resolved',
    dateFiled: '2026-11-20',
    assignedTo: 'Support Team',
    title: 'Washing machine still making loud banging noise during spin cycle',
    description: 'Shock absorber was replaced. Free warranty follow-up visit arranged; technician re-calibrated drum balancing springs.',
    photosCount: 1,
    timeline: [
      { time: '06:00 PM, 20 Nov', actor: 'Shanthi Narayanan', message: 'Re-opened complaint under 30d Kaivora promise.' },
      { time: '10:00 AM, 21 Nov', actor: 'Dinesh P.', message: 'Follow-up visit completed successfully.' },
    ],
  },
]

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState<ComplaintItem[]>(INITIAL_COMPLAINTS)
  const [activeTab, setActiveTab] = useState<ComplaintStatus | 'All'>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedComplaint, setSelectedComplaint] = useState<ComplaintItem | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [newResponseNote, setNewResponseNote] = useState('')

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  const counts = {
    all: complaints.length,
    open: complaints.filter((c) => c.status === 'Open').length,
    inReview: complaints.filter((c) => c.status === 'In Review').length,
    resolved: 142, // as requested
    escalated: complaints.filter((c) => c.status === 'Escalated').length,
  }

  const handleAction = (id: string, newStatus: ComplaintStatus, note: string) => {
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const updated = {
            ...c,
            status: newStatus,
            timeline: [
              ...c.timeline,
              {
                time: 'Just now',
                actor: 'Super Admin',
                message: note,
              },
            ],
          }
          if (selectedComplaint?.id === id) {
            setSelectedComplaint(updated)
          }
          return updated
        }
        return c
      })
    )
    showToast(`Complaint ${id} status updated to ${newStatus}.`)
  }

  const handleAddResponse = () => {
    if (!selectedComplaint || !newResponseNote.trim()) return
    const id = selectedComplaint.id
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const updated = {
            ...c,
            timeline: [
              ...c.timeline,
              {
                time: 'Just now',
                actor: 'Admin',
                message: newResponseNote.trim(),
              },
            ],
          }
          setSelectedComplaint(updated)
          return updated
        }
        return c
      })
    )
    setNewResponseNote('')
    showToast('Internal note and update added to complaint history.')
  }

  const filteredComplaints = complaints.filter((c) => {
    const matchesTab = activeTab === 'All' || c.status === activeTab
    const q = searchQuery.toLowerCase()
    const matchesSearch =
      c.id.toLowerCase().includes(q) ||
      c.customerName.toLowerCase().includes(q) ||
      c.workerName.toLowerCase().includes(q) ||
      c.bookingRef.toLowerCase().includes(q) ||
      c.title.toLowerCase().includes(q)
    return matchesTab && matchesSearch
  })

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
            Complaints Management
          </h1>
          <p className="text-stone-500 text-sm mt-0.5">
            Customer dispute tracking, service warranty audits, and worker disciplinary action
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-stone-700 bg-white px-3.5 py-2 rounded-xl border border-stone-200 shadow-sm">
          <ShieldAlert size={16} className="text-red-500" />
          <span>SLA Target: <strong>&lt; 2 hrs resolution</strong></span>
        </div>
      </div>

      {/* 4 Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          onClick={() => setActiveTab('Open')}
          className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm cursor-pointer hover:border-amber-400 transition-all"
        >
          <div className="flex items-center justify-between text-stone-500 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider">Open Tickets</span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
          </div>
          <div className="text-3xl font-black text-amber-600">8</div>
          <div className="text-[11px] text-stone-400 mt-1">Requires immediate review</div>
        </div>

        <div
          onClick={() => setActiveTab('In Review')}
          className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm cursor-pointer hover:border-blue-400 transition-all"
        >
          <div className="flex items-center justify-between text-stone-500 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider">In Review</span>
            <Clock size={16} className="text-blue-500" />
          </div>
          <div className="text-3xl font-black text-blue-600">5</div>
          <div className="text-[11px] text-stone-400 mt-1">Partner inquiries sent</div>
        </div>

        <div
          onClick={() => setActiveTab('Resolved')}
          className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm cursor-pointer hover:border-emerald-400 transition-all"
        >
          <div className="flex items-center justify-between text-stone-500 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider">Resolved</span>
            <CheckCircle2 size={16} className="text-emerald-600" />
          </div>
          <div className="text-3xl font-black text-emerald-700">142</div>
          <div className="text-[11px] text-stone-400 mt-1">96.8% satisfaction rate</div>
        </div>

        <div
          onClick={() => setActiveTab('Escalated')}
          className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm cursor-pointer hover:border-red-400 transition-all"
        >
          <div className="flex items-center justify-between text-stone-500 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider">Escalated</span>
            <AlertTriangle size={16} className="text-red-500" />
          </div>
          <div className="text-3xl font-black text-red-600">2</div>
          <div className="text-[11px] text-stone-400 mt-1">Finance & Legal review</div>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Status Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-stone-100 rounded-xl">
          {(['All', 'Open', 'In Review', 'Resolved', 'Escalated'] as (ComplaintStatus | 'All')[]).map((tab) => {
            const getTabBadge = () => {
              if (tab === 'All') return counts.all
              if (tab === 'Open') return counts.open
              if (tab === 'In Review') return counts.inReview
              if (tab === 'Resolved') return counts.resolved
              if (tab === 'Escalated') return counts.escalated
              return 0
            }
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === tab
                    ? 'bg-[#173B35] text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                    activeTab === tab ? 'bg-white/20 text-white' : 'bg-stone-200 text-stone-600'
                  }`}
                >
                  {getTabBadge()}
                </span>
              </button>
            )
          })}
        </div>

        {/* Search */}
        <div className="relative min-w-[280px]">
          <Search size={16} className="absolute inset-y-0 left-3.5 my-auto text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search complaint #, booking, customer, worker..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-200 bg-stone-50 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Complaints Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50/80 border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500 font-bold">
                <th className="py-3.5 px-4">Ticket #</th>
                <th className="py-3.5 px-4">Type & Title</th>
                <th className="py-3.5 px-4">Booking Ref</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Worker</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4">Date Filed</th>
                <th className="py-3.5 px-4">Assigned To</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs">
              {filteredComplaints.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-10 text-center text-stone-400">
                    No complaints found matching current filter.
                  </td>
                </tr>
              ) : (
                filteredComplaints.map((item) => (
                  <tr key={item.id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#173B35]">
                      {item.id}
                    </td>

                    <td className="py-3.5 px-4 max-w-[240px]">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            item.type === 'Quality'
                              ? 'bg-purple-50 text-purple-700'
                              : item.type === 'Unprofessional'
                              ? 'bg-red-50 text-red-700'
                              : item.type === 'Payment'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-stone-100 text-stone-700'
                          }`}
                        >
                          {item.type}
                        </span>
                        {item.photosCount > 0 && (
                          <span className="flex items-center gap-0.5 text-[10px] text-stone-400">
                            <Camera size={11} />
                            <span>{item.photosCount}</span>
                          </span>
                        )}
                      </div>
                      <div className="font-semibold text-stone-900 truncate" title={item.title}>
                        {item.title}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-[11px] text-stone-600 whitespace-nowrap">
                      {item.bookingRef}
                    </td>

                    <td className="py-3.5 px-4 font-medium text-stone-800">
                      {item.customerName}
                    </td>

                    <td className="py-3.5 px-4 text-stone-700 font-medium">
                      <div>{item.workerName}</div>
                      <div className="text-[10px] text-stone-400">{item.serviceCategory}</div>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          item.status === 'Open'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : item.status === 'In Review'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : item.status === 'Resolved'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-stone-500 whitespace-nowrap">
                      {formatDate(item.dateFiled)}
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`text-[11px] font-medium ${
                          item.assignedTo === 'Unassigned'
                            ? 'text-red-500 font-bold underline'
                            : 'text-stone-700'
                        }`}
                      >
                        {item.assignedTo}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedComplaint(item)}
                        className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-[#173B35] hover:text-white text-[#173B35] font-semibold text-xs transition-colors"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Drawer Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-stone-200 relative animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setSelectedComplaint(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100"
            >
              <X size={18} />
            </button>

            {/* Header info */}
            <div className="border-b border-stone-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-[#173B35]">
                  {selectedComplaint.id}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    selectedComplaint.status === 'Open'
                      ? 'bg-amber-100 text-amber-800'
                      : selectedComplaint.status === 'In Review'
                      ? 'bg-blue-100 text-blue-800'
                      : selectedComplaint.status === 'Resolved'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {selectedComplaint.status}
                </span>
                <span className="text-stone-400 text-xs">• Booking {selectedComplaint.bookingRef}</span>
              </div>
              <h2 className="text-lg font-bold text-stone-900 mt-2">
                {selectedComplaint.title}
              </h2>
            </div>

            {/* Stakeholders Info Grid */}
            <div className="grid grid-cols-2 gap-3 py-4 text-xs border-b border-stone-100">
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <span className="text-stone-400 block mb-0.5 font-semibold">Customer</span>
                <div className="font-bold text-stone-900 text-sm">{selectedComplaint.customerName}</div>
                <div className="text-stone-500 mt-0.5">{selectedComplaint.customerPhone}</div>
              </div>

              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <span className="text-stone-400 block mb-0.5 font-semibold">Worker Partner</span>
                <div className="font-bold text-stone-900 text-sm">{selectedComplaint.workerName}</div>
                <div className="text-stone-500 mt-0.5">
                  {selectedComplaint.workerPhone} • {selectedComplaint.serviceCategory}
                </div>
              </div>
            </div>

            {/* Complaint Full Description */}
            <div className="py-4 space-y-2 border-b border-stone-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                Complaint Statement
              </h3>
              <p className="text-sm text-stone-800 leading-relaxed bg-amber-50/50 p-4 rounded-xl border border-amber-100">
                "{selectedComplaint.description}"
              </p>

              {/* Photo Attachments (Placeholder mock) */}
              {selectedComplaint.photosCount > 0 && (
                <div className="pt-2">
                  <span className="text-xs font-semibold text-stone-500 block mb-2">
                    Evidence Photos ({selectedComplaint.photosCount})
                  </span>
                  <div className="flex items-center gap-3">
                    {Array.from({ length: selectedComplaint.photosCount }).map((_, idx) => (
                      <div
                        key={idx}
                        className="w-24 h-20 rounded-xl bg-stone-100 border border-stone-200 flex flex-col items-center justify-center text-stone-400 text-[10px] font-medium hover:border-[#173B35] cursor-pointer"
                      >
                        <Camera size={20} className="mb-1 text-stone-500" />
                        <span>Photo #{idx + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Timeline & Responses */}
            <div className="py-4 space-y-3 border-b border-stone-100">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                Resolution History
              </h3>
              <div className="space-y-2.5">
                {selectedComplaint.timeline.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-stone-50 border border-stone-100 text-xs">
                    <div className="flex items-center justify-between text-stone-400 text-[11px] mb-1">
                      <span className="font-bold text-stone-700">{item.actor}</span>
                      <span>{item.time}</span>
                    </div>
                    <p className="text-stone-700">{item.message}</p>
                  </div>
                ))}
              </div>

              {/* Add Note Input */}
              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={newResponseNote}
                  onChange={(e) => setNewResponseNote(e.target.value)}
                  placeholder="Type an internal note or update message..."
                  className="flex-1 px-3.5 py-2 rounded-xl border border-stone-200 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#173B35]"
                />
                <button
                  onClick={handleAddResponse}
                  className="px-4 py-2 rounded-xl bg-[#173B35] text-white font-bold text-xs hover:bg-[#1f4c44] flex items-center gap-1.5"
                >
                  <Send size={13} />
                  <span>Add Note</span>
                </button>
              </div>
            </div>

            {/* Resolution Actions Bar */}
            <div className="pt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => handleAction(selectedComplaint.id, 'In Review', 'Assigned to Senior Operations Desk for phone inquiry.')}
                  className="px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs transition-colors"
                >
                  Assign to Me
                </button>

                <button
                  onClick={() => handleAction(selectedComplaint.id, 'Escalated', 'Case escalated to Kaivora Quality Audit & Legal board.')}
                  className="px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs transition-colors"
                >
                  Escalate
                </button>

                <button
                  onClick={() => handleAction(selectedComplaint.id, 'Resolved', 'Customer satisfied with service warranty revisit or resolution.')}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors"
                >
                  Mark Resolved
                </button>

                <button
                  onClick={() => {
                    handleAction(selectedComplaint.id, 'Resolved', 'Refund of full service fee credited to original payment source.')
                    showToast(`Full refund initiated for ${selectedComplaint.bookingRef}.`)
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#E9A34A] hover:bg-[#d89239] text-[#173B35] font-bold text-xs transition-colors flex items-center gap-1"
                >
                  <DollarSign size={13} />
                  <span>Issue Refund</span>
                </button>
              </div>

              <button
                onClick={() => setSelectedComplaint(null)}
                className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-600 text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

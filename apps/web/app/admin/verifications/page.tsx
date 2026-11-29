'use client'

import { useState } from 'react'
import {
  ShieldCheck, AlertTriangle, CheckCircle2, XCircle, Search,
  Filter, Eye, FileText, Check, X, Clock, User, Download,
  ExternalLink, ChevronRight, ShieldAlert
} from 'lucide-react'

interface VerificationItem {
  id: string
  workerId: string
  workerName: string
  phone: string
  trade: string
  location: string
  submittedAt: string
  status: 'pending' | 'approved' | 'rejected'
  documents: {
    type: 'aadhaar' | 'police_clearance' | 'trade_license' | 'address_proof'
    name: string
    number: string
    fileUrl: string
    status: 'verified' | 'pending' | 'flagged'
  }[]
  rejectionReason?: string
}

const MOCK_VERIFICATIONS: VerificationItem[] = [
  {
    id: 'VER-891',
    workerId: 'wkr-06',
    workerName: 'Senthil Nathan',
    phone: '+91 94871 23456',
    trade: 'Electrician (ITI Certified)',
    location: 'RS Puram, Coimbatore',
    submittedAt: 'Today, 10:15 AM',
    status: 'pending',
    documents: [
      {
        type: 'aadhaar',
        name: 'Aadhaar Card (UIDAI)',
        number: 'XXXX-XXXX-8492',
        fileUrl: '#',
        status: 'verified',
      },
      {
        type: 'police_clearance',
        name: 'Tamil Nadu Police Verification Certificate',
        number: 'TN-POL-CBE-2026-9921',
        fileUrl: '#',
        status: 'verified',
      },
      {
        type: 'trade_license',
        name: 'Govt ITI Wireman National Trade Certificate (NTC)',
        number: 'NTC-ELEC-449102',
        fileUrl: '#',
        status: 'pending',
      },
      {
        type: 'address_proof',
        name: 'TANGEDCO Electricity Bill (Coimbatore North)',
        number: 'EB-03-241-8912',
        fileUrl: '#',
        status: 'verified',
      },
    ],
  },
  {
    id: 'VER-892',
    workerId: 'wkr-07',
    workerName: 'Manikandan P',
    phone: '+91 93601 98765',
    trade: 'Master Plumber',
    location: 'Gandhipuram, Coimbatore',
    submittedAt: 'Today, 09:30 AM',
    status: 'pending',
    documents: [
      {
        type: 'aadhaar',
        name: 'Aadhaar Card (UIDAI)',
        number: 'XXXX-XXXX-1934',
        fileUrl: '#',
        status: 'verified',
      },
      {
        type: 'police_clearance',
        name: 'Police Clearance Certificate',
        number: 'TN-POL-CBE-2026-8812',
        fileUrl: '#',
        status: 'pending',
      },
      {
        type: 'trade_license',
        name: 'Plumbing & Sanitary Tech Certification',
        number: 'PSTC-2022-771',
        fileUrl: '#',
        status: 'pending',
      },
    ],
  },
  {
    id: 'VER-890',
    workerId: 'wkr-08',
    workerName: 'Vijayalakshmi G',
    phone: '+91 97862 34567',
    trade: 'Deep Home Cleaning Specialist',
    location: 'Saibaba Colony, Coimbatore',
    submittedAt: 'Yesterday, 04:45 PM',
    status: 'pending',
    documents: [
      {
        type: 'aadhaar',
        name: 'Aadhaar Card (UIDAI)',
        number: 'XXXX-XXXX-5521',
        fileUrl: '#',
        status: 'verified',
      },
      {
        type: 'address_proof',
        name: 'Ration Card / Smart Card (TN PDS)',
        number: 'TN-PDS-CBE-99412',
        fileUrl: '#',
        status: 'verified',
      },
      {
        type: 'police_clearance',
        name: 'Police Clearance Certificate',
        number: 'Pending upload by partner',
        fileUrl: '#',
        status: 'flagged',
      },
    ],
  },
  {
    id: 'VER-888',
    workerId: 'wkr-01',
    workerName: 'Karthik Subramanian',
    phone: '+91 98421 87654',
    trade: 'Chief Electrician',
    location: 'Peelamedu, Coimbatore',
    submittedAt: '24 Nov 2026',
    status: 'approved',
    documents: [
      {
        type: 'aadhaar',
        name: 'Aadhaar Card (UIDAI)',
        number: 'XXXX-XXXX-3312',
        fileUrl: '#',
        status: 'verified',
      },
      {
        type: 'trade_license',
        name: 'Tamil Nadu Electrical Licensing Board (Competency B)',
        number: 'TNELB-C-98442',
        fileUrl: '#',
        status: 'verified',
      },
    ],
  },
  {
    id: 'VER-882',
    workerId: 'wkr-10',
    workerName: 'Ramkumar V',
    phone: '+91 94420 12349',
    trade: 'Painter',
    location: 'Town Hall, Coimbatore',
    submittedAt: '20 Nov 2026',
    status: 'rejected',
    rejectionReason: 'Aadhaar scan was blurry and Police Clearance report showed discrepancy in home jurisdiction.',
    documents: [
      {
        type: 'aadhaar',
        name: 'Aadhaar Card',
        number: 'Unreadable Scan',
        fileUrl: '#',
        status: 'flagged',
      },
    ],
  },
]

export default function VerificationsPage() {
  const [verifications, setVerifications] = useState<VerificationItem[]>(MOCK_VERIFICATIONS)
  const [selectedTab, setSelectedTab] = useState<'pending' | 'approved' | 'rejected' | 'all'>('pending')
  const [selectedItem, setSelectedItem] = useState<VerificationItem | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [rejectionModalItem, setRejectionModalItem] = useState<VerificationItem | null>(null)
  const [rejectReason, setRejectReason] = useState('Documents are blurry or unreadable')
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  const handleApprove = (id: string) => {
    setVerifications((prev) =>
      prev.map((v) => (v.id === id ? { ...v, status: 'approved' } : v))
    )
    if (selectedItem?.id === id) {
      setSelectedItem((prev) => (prev ? { ...prev, status: 'approved' } : null))
    }
    showToast('Partner KYC successfully approved and activated.')
  }

  const handleReject = () => {
    if (!rejectionModalItem) return
    setVerifications((prev) =>
      prev.map((v) =>
        v.id === rejectionModalItem.id
          ? { ...v, status: 'rejected', rejectionReason: rejectReason }
          : v
      )
    )
    if (selectedItem?.id === rejectionModalItem.id) {
      setSelectedItem(null)
    }
    setRejectionModalItem(null)
    showToast('Application marked as rejected with feedback sent to partner.')
  }

  const filteredItems = verifications.filter((v) => {
    const matchesTab = selectedTab === 'all' || v.status === selectedTab
    const matchesSearch =
      v.workerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.trade.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.id.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTab && matchesSearch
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
            Partner KYC & Verifications
          </h1>
          <p className="text-stone-500 text-sm mt-0.5">
            Review background checks, government IDs, and trade trade credentials
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-stone-600 bg-white px-3.5 py-2 rounded-xl border border-stone-200 shadow-sm">
          <Clock size={15} className="text-[#E9A34A]" />
          <span>Avg Review Time: <strong>4.2 hrs</strong></span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-semibold">Pending Review</span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
          </div>
          <div className="text-2xl font-black text-amber-600">23</div>
          <div className="text-[11px] text-stone-400 mt-1">3 submitted today</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-semibold">Total Verified</span>
            <CheckCircle2 size={15} className="text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-700">589</div>
          <div className="text-[11px] text-stone-400 mt-1">94.3% passing rate</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-semibold">Rejected / Flagged</span>
            <XCircle size={15} className="text-red-500" />
          </div>
          <div className="text-2xl font-black text-red-600">26</div>
          <div className="text-[11px] text-stone-400 mt-1">4.1% rejection rate</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-semibold">Background Checks</span>
            <ShieldCheck size={15} className="text-[#173B35]" />
          </div>
          <div className="text-2xl font-black text-[#173B35]">100%</div>
          <div className="text-[11px] text-stone-400 mt-1">Tamil Nadu Police compliant</div>
        </div>
      </div>

      {/* Tabs and Search */}
      <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Status Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-xl">
          <button
            onClick={() => setSelectedTab('pending')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedTab === 'pending'
                ? 'bg-white text-[#173B35] shadow-xs'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            Pending (23)
          </button>
          <button
            onClick={() => setSelectedTab('approved')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedTab === 'approved'
                ? 'bg-white text-emerald-700 shadow-xs'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            Approved (589)
          </button>
          <button
            onClick={() => setSelectedTab('rejected')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedTab === 'rejected'
                ? 'bg-white text-red-700 shadow-xs'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            Rejected (26)
          </button>
          <button
            onClick={() => setSelectedTab('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              selectedTab === 'all'
                ? 'bg-white text-[#173B35] shadow-xs'
                : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            All
          </button>
        </div>

        {/* Search */}
        <div className="relative min-w-[260px]">
          <Search size={16} className="absolute inset-y-0 left-3.5 my-auto text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search candidate name or ID..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-200 bg-stone-50 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Verification List / Table */}
      <div className="space-y-3">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm hover:border-stone-300 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            {/* Partner Info */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#173B35] text-[#E9A34A] font-black text-sm flex items-center justify-center flex-shrink-0 shadow-sm">
                {item.workerName
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-stone-900 text-sm md:text-base">
                    {item.workerName}
                  </h3>
                  <span className="font-mono text-[11px] text-stone-400">
                    {item.id} • {item.workerId}
                  </span>
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      item.status === 'approved'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : item.status === 'pending'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-red-50 text-red-700 border border-red-200'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <div className="text-xs text-stone-500 mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-semibold text-stone-700">{item.trade}</span>
                  <span>•</span>
                  <span>{item.location}</span>
                  <span>•</span>
                  <span>Submitted {item.submittedAt}</span>
                </div>

                {item.rejectionReason && (
                  <div className="mt-2 text-xs bg-red-50 border border-red-100 text-red-700 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                    <AlertTriangle size={14} className="flex-shrink-0" />
                    <span>Reason: {item.rejectionReason}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Documents preview pill list */}
            <div className="flex flex-wrap items-center gap-2">
              {item.documents.map((doc, idx) => (
                <div
                  key={idx}
                  className="px-2.5 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-[11px] flex items-center gap-1.5"
                >
                  <FileText size={12} className="text-stone-400" />
                  <span className="text-stone-700 font-medium">{doc.name.split(' ')[0]}</span>
                  {doc.status === 'verified' ? (
                    <CheckCircle2 size={12} className="text-emerald-600" />
                  ) : doc.status === 'flagged' ? (
                    <AlertTriangle size={12} className="text-amber-500" />
                  ) : (
                    <Clock size={12} className="text-stone-400" />
                  )}
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 border-t lg:border-t-0 pt-3 lg:pt-0">
              <button
                onClick={() => setSelectedItem(item)}
                className="px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-xs flex items-center gap-1.5 transition-colors"
              >
                <Eye size={14} />
                <span>Inspect KYC</span>
              </button>

              {item.status === 'pending' && (
                <>
                  <button
                    onClick={() => handleApprove(item.id)}
                    className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
                  >
                    <Check size={14} />
                    <span>Approve</span>
                  </button>
                  <button
                    onClick={() => setRejectionModalItem(item)}
                    className="px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <X size={14} />
                    <span>Reject</span>
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* KYC Inspection Drawer / Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-stone-200 relative animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100"
            >
              <X size={18} />
            </button>

            <div className="border-b border-stone-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-stone-400">{selectedItem.id}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    selectedItem.status === 'approved'
                      ? 'bg-emerald-50 text-emerald-700'
                      : selectedItem.status === 'pending'
                      ? 'bg-amber-50 text-amber-700'
                      : 'bg-red-50 text-red-700'
                  }`}
                >
                  {selectedItem.status}
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#173B35] mt-1">
                {selectedItem.workerName}
              </h2>
              <p className="text-xs text-stone-500">
                {selectedItem.trade} • {selectedItem.phone} • {selectedItem.location}
              </p>
            </div>

            {/* Document Checklist */}
            <div className="py-4 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                Submitted Verification Documents
              </h3>

              <div className="space-y-3">
                {selectedItem.documents.map((doc, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-xl bg-white border border-stone-200 text-[#173B35]">
                        <FileText size={20} />
                      </div>
                      <div>
                        <div className="font-bold text-stone-800 text-xs">{doc.name}</div>
                        <div className="font-mono text-[11px] text-stone-500 mt-0.5">
                          ID: {doc.number}
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => alert(`Simulating viewing of ${doc.name}`)}
                            className="text-[11px] font-semibold text-[#173B35] hover:underline flex items-center gap-1"
                          >
                            <ExternalLink size={11} />
                            <span>Preview Document</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                          doc.status === 'verified'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : doc.status === 'flagged'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-stone-200 text-stone-700'
                        }`}
                      >
                        {doc.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Verification Checklist */}
              <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-2">
                <span className="text-xs font-bold text-emerald-900 block">
                  Kaivora Verification Standards Checklist
                </span>
                <label className="flex items-center gap-2 text-xs text-stone-700 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded text-[#173B35]" />
                  <span>Aadhaar biometric matching confirmed with UIDAI database</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-stone-700 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded text-[#173B35]" />
                  <span>No active criminal FIR or pending court warrant in Tamil Nadu</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-stone-700 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded text-[#173B35]" />
                  <span>Trade experience verified via phone reference or certificate</span>
                </label>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
              <button
                onClick={() => setSelectedItem(null)}
                className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold"
              >
                Close
              </button>

              {selectedItem.status === 'pending' && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setRejectionModalItem(selectedItem)
                      setSelectedItem(null)
                    }}
                    className="px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold"
                  >
                    Reject KYC
                  </button>
                  <button
                    onClick={() => handleApprove(selectedItem.id)}
                    className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                  >
                    Approve & Activate Worker
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {rejectionModalItem && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200">
            <h3 className="text-lg font-bold text-red-700 mb-1">
              Reject KYC for {rejectionModalItem.workerName}
            </h3>
            <p className="text-xs text-stone-500 mb-4">
              Select or specify a reason. The partner will be notified via SMS and app notification to re-upload.
            </p>

            <div className="space-y-3 mb-5 text-xs">
              <label className="block text-stone-700 font-semibold">Rejection Reason</label>
              <select
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-stone-200 text-xs bg-white text-stone-800"
              >
                <option value="Documents are blurry or unreadable">
                  Documents are blurry or unreadable
                </option>
                <option value="Police Clearance Certificate missing or expired">
                  Police Clearance Certificate missing or expired
                </option>
                <option value="Name on Aadhaar does not match registered bank account">
                  Name on Aadhaar does not match registered bank account
                </option>
                <option value="Invalid trade competency or electrical license">
                  Invalid trade competency or electrical license
                </option>
                <option value="Address is outside Kaivora service coverage area">
                  Address is outside Kaivora service coverage area
                </option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setRejectionModalItem(null)}
                className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

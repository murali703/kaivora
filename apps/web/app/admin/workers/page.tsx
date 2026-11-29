'use client'

import { useState, useMemo } from 'react'
import {
  UserCheck, Search, Plus, Filter, Eye, CheckCircle2,
  AlertTriangle, XCircle, Star, Phone, MapPin, X,
  Shield, Check, ArrowRight, UserPlus
} from 'lucide-react'
import { WORKERS } from '@/lib/mock-data'

interface WorkerRecord {
  id: string
  name: string
  phone: string
  initials: string
  experience: number
  primaryCategory: string
  areas: string[]
  verificationStatus: 'approved' | 'pending' | 'rejected'
  isOnline: boolean
  totalJobs: number
  rating: number
  joinedDate: string
}

const INITIAL_WORKERS: WorkerRecord[] = [
  ...WORKERS.map((w) => ({
    id: w.id,
    name: w.name,
    phone: w.phone,
    initials: w.initials,
    experience: w.experience,
    primaryCategory: w.skills[0]?.categoryName || 'General',
    areas: w.serviceAreas,
    verificationStatus: w.verificationStatus as 'approved' | 'pending' | 'rejected',
    isOnline: w.isOnline,
    totalJobs: w.totalCompletedJobs,
    rating: w.rating,
    joinedDate: w.joinedAt,
  })),
  {
    id: 'wkr-06',
    name: 'Senthil Nathan',
    phone: '+91 94871 23456',
    initials: 'SN',
    experience: 6,
    primaryCategory: 'Electrician',
    areas: ['RS Puram', 'Saibaba Colony', 'Vadavalli'],
    verificationStatus: 'pending',
    isOnline: false,
    totalJobs: 0,
    rating: 0.0,
    joinedDate: '2026-11-23',
  },
  {
    id: 'wkr-07',
    name: 'Manikandan P',
    phone: '+91 93601 98765',
    initials: 'MP',
    experience: 4,
    primaryCategory: 'Plumber',
    areas: ['Gandhipuram', 'Peelamedu'],
    verificationStatus: 'pending',
    isOnline: false,
    totalJobs: 0,
    rating: 0.0,
    joinedDate: '2026-11-22',
  },
  {
    id: 'wkr-08',
    name: 'Vijayalakshmi G',
    phone: '+91 97862 34567',
    initials: 'VG',
    experience: 3,
    primaryCategory: 'Cleaning',
    areas: ['Saibaba Colony', 'Ramanathapuram'],
    verificationStatus: 'pending',
    isOnline: false,
    totalJobs: 0,
    rating: 0.0,
    joinedDate: '2026-11-21',
  },
  {
    id: 'wkr-09',
    name: 'Anbuchelvan D',
    phone: '+91 98425 67890',
    initials: 'AD',
    experience: 9,
    primaryCategory: 'Carpenter',
    areas: ['Peelamedu', 'Singanallur', 'Hopes College'],
    verificationStatus: 'approved',
    isOnline: true,
    totalJobs: 89,
    rating: 4.8,
    joinedDate: '2023-08-14',
  },
  {
    id: 'wkr-10',
    name: 'Ramkumar V',
    phone: '+91 94420 12349',
    initials: 'RV',
    experience: 4,
    primaryCategory: 'Painter',
    areas: ['Town Hall', 'Ukkadam'],
    verificationStatus: 'rejected',
    isOnline: false,
    totalJobs: 12,
    rating: 3.2,
    joinedDate: '2024-05-10',
  },
]

export default function WorkersPage() {
  const [workers, setWorkers] = useState<WorkerRecord[]>(INITIAL_WORKERS)
  const [searchQuery, setSearchQuery] = useState('')
  const [verificationFilter, setVerificationFilter] = useState<'all' | 'approved' | 'pending' | 'rejected'>('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [onlineFilter, setOnlineFilter] = useState<'all' | 'online' | 'offline'>('all')
  const [selectedWorker, setSelectedWorker] = useState<WorkerRecord | null>(null)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [notification, setNotification] = useState<string | null>(null)

  const [newName, setNewName] = useState('')
  const [newPhone, setNewPhone] = useState('')
  const [newCategory, setNewCategory] = useState('Electrician')
  const [newExp, setNewExp] = useState('5')

  const showToast = (msg: string) => {
    setNotification(msg)
    setTimeout(() => setNotification(null), 3000)
  }

  const handleApprove = (id: string) => {
    setWorkers((prev) =>
      prev.map((w) => (w.id === id ? { ...w, verificationStatus: 'approved' } : w))
    )
    showToast('Worker successfully approved and notified.')
  }

  const handleToggleSuspend = (id: string) => {
    setWorkers((prev) =>
      prev.map((w) => {
        if (w.id === id) {
          const nextStatus = w.verificationStatus === 'rejected' ? 'approved' : 'rejected'
          showToast(`Worker ${w.name} ${nextStatus === 'rejected' ? 'suspended' : 're-activated'}.`)
          return { ...w, verificationStatus: nextStatus, isOnline: nextStatus === 'approved' }
        }
        return w
      })
    )
  }

  const handleAddWorker = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newName || !newPhone) return

    const newWorker: WorkerRecord = {
      id: `wkr-${String(workers.length + 1).padStart(2, '0')}`,
      name: newName,
      phone: newPhone.startsWith('+91') ? newPhone : `+91 ${newPhone}`,
      initials: newName
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase(),
      experience: Number(newExp) || 3,
      primaryCategory: newCategory,
      areas: ['RS Puram', 'Gandhipuram'],
      verificationStatus: 'pending',
      isOnline: false,
      totalJobs: 0,
      rating: 0.0,
      joinedDate: new Date().toISOString().slice(0, 10),
    }

    setWorkers((prev) => [newWorker, ...prev])
    setIsAddModalOpen(false)
    setNewName('')
    setNewPhone('')
    showToast(`Worker application for ${newWorker.name} added.`)
  }

  const filteredWorkers = useMemo(() => {
    return workers.filter((w) => {
      const matchesSearch =
        w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.phone.includes(searchQuery) ||
        w.primaryCategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.id.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesVerif =
        verificationFilter === 'all' || w.verificationStatus === verificationFilter

      const matchesCat =
        categoryFilter === 'all' ||
        w.primaryCategory.toLowerCase() === categoryFilter.toLowerCase()

      const matchesOnline =
        onlineFilter === 'all' || (onlineFilter === 'online' ? w.isOnline : !w.isOnline)

      return matchesSearch && matchesVerif && matchesCat && matchesOnline
    })
  }, [workers, searchQuery, verificationFilter, categoryFilter, onlineFilter])

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {notification && (
        <div className="fixed top-6 right-6 z-50 bg-[#173B35] text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 border border-[#E9A34A]/40 text-sm">
          <Check size={18} className="text-[#E9A34A]" />
          <span>{notification}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#173B35] tracking-tight">
            Workers
          </h1>
          <p className="text-stone-500 text-sm mt-0.5">
            Manage service professionals, KYC approvals, and live availability
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#173B35] text-white text-sm font-semibold hover:bg-[#1f4c44] transition-all shadow-sm"
          >
            <UserPlus size={16} className="text-[#E9A34A]" />
            <span>Add Worker</span>
          </button>
        </div>
      </div>

      {/* Summary Chips */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="px-4 py-2 rounded-xl bg-white border border-stone-200 text-xs font-semibold text-stone-700 shadow-sm flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-stone-400" />
          <span>Total:</span>
          <strong className="text-stone-900 font-extrabold text-sm">638</strong>
        </div>
        <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 shadow-sm flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span>Verified:</span>
          <strong className="text-emerald-950 font-extrabold text-sm">589</strong>
        </div>
        <div className="px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-800 shadow-sm flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
          <span>Pending:</span>
          <strong className="text-amber-950 font-extrabold text-sm">23</strong>
        </div>
        <div className="px-4 py-2 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-800 shadow-sm flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <span>Rejected:</span>
          <strong className="text-red-950 font-extrabold text-sm">26</strong>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search size={18} className="absolute inset-y-0 left-3.5 my-auto text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by worker name, phone (+91), trade or ID..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50/50 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:bg-white transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200 text-xs font-medium text-stone-700">
            <Filter size={14} className="text-stone-400" />
            <span>Verification:</span>
            <select
              value={verificationFilter}
              onChange={(e) => setVerificationFilter(e.target.value as any)}
              className="bg-transparent font-semibold text-[#173B35] focus:outline-none cursor-pointer"
            >
              <option value="all">All</option>
              <option value="approved">Verified (589)</option>
              <option value="pending">Pending (23)</option>
              <option value="rejected">Rejected (26)</option>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200 text-xs font-medium text-stone-700">
            <span>Category:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-transparent font-semibold text-[#173B35] focus:outline-none cursor-pointer"
            >
              <option value="all">All Categories</option>
              <option value="electrician">Electrician</option>
              <option value="plumber">Plumber</option>
              <option value="ac technician">AC Technician</option>
              <option value="cleaning">Cleaning</option>
              <option value="appliance repair">Appliance Repair</option>
              <option value="carpenter">Carpenter</option>
              <option value="painter">Painter</option>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200 text-xs font-medium text-stone-700">
            <span>Online:</span>
            <select
              value={onlineFilter}
              onChange={(e) => setOnlineFilter(e.target.value as any)}
              className="bg-transparent font-semibold text-[#173B35] focus:outline-none cursor-pointer"
            >
              <option value="all">All</option>
              <option value="online">Online Now</option>
              <option value="offline">Offline</option>
            </select>
          </div>
        </div>
      </div>

      {/* Workers Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50/80 border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500 font-bold">
                <th className="py-3.5 px-4"># ID</th>
                <th className="py-3.5 px-4">Name & Experience</th>
                <th className="py-3.5 px-4">Phone</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4 text-center">Verification</th>
                <th className="py-3.5 px-4 text-center">Online Status</th>
                <th className="py-3.5 px-4 text-center">Bookings</th>
                <th className="py-3.5 px-4 text-right">Rating</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs">
              {filteredWorkers.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-stone-400">
                    No service workers match the selected criteria.
                  </td>
                </tr>
              ) : (
                filteredWorkers.map((wkr) => (
                  <tr key={wkr.id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-stone-600">
                      {wkr.id}
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#173B35] text-[#E9A34A] font-black text-xs flex items-center justify-center flex-shrink-0">
                          {wkr.initials}
                        </div>
                        <div>
                          <div className="font-bold text-stone-800 text-sm">{wkr.name}</div>
                          <div className="text-[11px] text-stone-400">
                            {wkr.experience} yrs experience
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-medium text-stone-700 whitespace-nowrap">
                      {wkr.phone}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2.5 py-1 rounded-md bg-stone-100 text-stone-800 font-semibold text-[11px]">
                        {wkr.primaryCategory}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold capitalize ${
                          wkr.verificationStatus === 'approved'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : wkr.verificationStatus === 'pending'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}
                      >
                        {wkr.verificationStatus === 'approved' && <CheckCircle2 size={12} />}
                        {wkr.verificationStatus === 'pending' && <AlertTriangle size={12} />}
                        {wkr.verificationStatus === 'rejected' && <XCircle size={12} />}
                        <span>{wkr.verificationStatus}</span>
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            wkr.isOnline
                              ? 'bg-emerald-500 animate-pulse'
                              : 'bg-stone-300'
                          }`}
                        />
                        <span className={wkr.isOnline ? 'text-emerald-700' : 'text-stone-400'}>
                          {wkr.isOnline ? 'Online' : 'Offline'}
                        </span>
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span className="font-extrabold text-stone-800">{wkr.totalJobs}</span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      {wkr.rating > 0 ? (
                        <span className="inline-flex items-center gap-1 font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">
                          <Star size={11} className="fill-amber-500 text-amber-500" />
                          {wkr.rating.toFixed(1)}
                        </span>
                      ) : (
                        <span className="text-stone-400 text-[11px]">New</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => setSelectedWorker(wkr)}
                          className="px-2.5 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-[#173B35] font-semibold text-xs transition-colors"
                        >
                          View
                        </button>

                        {wkr.verificationStatus === 'pending' && (
                          <button
                            onClick={() => handleApprove(wkr.id)}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors"
                          >
                            Approve
                          </button>
                        )}

                        {wkr.verificationStatus !== 'pending' && (
                          <button
                            onClick={() => handleToggleSuspend(wkr.id)}
                            className={`px-2.5 py-1.5 rounded-lg font-semibold text-xs transition-colors ${
                              wkr.verificationStatus === 'rejected'
                                ? 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                                : 'bg-red-50 hover:bg-red-100 text-red-700'
                            }`}
                          >
                            {wkr.verificationStatus === 'rejected' ? 'Reactivate' : 'Suspend'}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-stone-50/50 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <div>
            Showing <strong className="text-stone-800">1-{filteredWorkers.length}</strong> of{' '}
            <strong className="text-stone-800">638</strong> service partners
          </div>
          <div className="text-stone-500">
            Coimbatore service partner directory (Real-time sync)
          </div>
        </div>
      </div>

      {/* Add Worker Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200 relative animate-in fade-in zoom-in-95">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100"
            >
              <X size={18} />
            </button>

            <h3 className="text-xl font-bold text-[#173B35] mb-1">Add Service Partner</h3>
            <p className="text-xs text-stone-500 mb-5">
              Enter professional details for onboarding and verification.
            </p>

            <form onSubmit={handleAddWorker} className="space-y-4 text-xs">
              <div>
                <label className="block text-stone-700 font-semibold mb-1">Full Name</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Ramesh Kannan"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#173B35] text-stone-900"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">Phone Number (+91)</label>
                <input
                  type="text"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#173B35] text-stone-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Primary Skill</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#173B35] text-stone-900 bg-white"
                  >
                    <option value="Electrician">Electrician</option>
                    <option value="Plumber">Plumber</option>
                    <option value="AC Technician">AC Technician</option>
                    <option value="Carpenter">Carpenter</option>
                    <option value="Cleaning">Cleaning</option>
                    <option value="Appliance Repair">Appliance Repair</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Experience (Years)</label>
                  <input
                    type="number"
                    value={newExp}
                    onChange={(e) => setNewExp(e.target.value)}
                    min="1"
                    max="40"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#173B35] text-stone-900"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#173B35] text-white hover:bg-[#1f4c44] font-bold"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Worker Detail Modal */}
      {selectedWorker && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-stone-200 relative animate-in fade-in zoom-in-95">
            <button
              onClick={() => setSelectedWorker(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-4 border-b border-stone-100 pb-5">
              <div className="w-14 h-14 rounded-2xl bg-[#173B35] text-[#E9A34A] font-extrabold text-xl flex items-center justify-center shadow-md">
                {selectedWorker.initials}
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#173B35]">{selectedWorker.name}</h3>
                <p className="text-xs text-stone-400">
                  ID: {selectedWorker.id} • {selectedWorker.primaryCategory}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      selectedWorker.verificationStatus === 'approved'
                        ? 'bg-emerald-50 text-emerald-700'
                        : selectedWorker.verificationStatus === 'pending'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {selectedWorker.verificationStatus}
                  </span>
                  <span className="text-[11px] text-stone-500">
                    {selectedWorker.isOnline ? '🟢 Online now' : '⚪ Offline'}
                  </span>
                </div>
              </div>
            </div>

            <div className="py-4 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                  <span className="text-stone-400 block mb-0.5">Phone Contact</span>
                  <span className="font-bold text-stone-800 text-sm">{selectedWorker.phone}</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                  <span className="text-stone-400 block mb-0.5">Experience</span>
                  <span className="font-bold text-stone-800 text-sm">
                    {selectedWorker.experience} Years
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                <span className="text-stone-400 block mb-1">Assigned Service Areas</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedWorker.areas.map((a) => (
                    <span
                      key={a}
                      className="px-2 py-0.5 rounded-md bg-stone-200/70 text-stone-700 font-semibold text-[11px]"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100">
                  <span className="text-emerald-700 block mb-0.5">Jobs Completed</span>
                  <span className="font-extrabold text-emerald-950 text-lg">
                    {selectedWorker.totalJobs} Bookings
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-100">
                  <span className="text-amber-700 block mb-0.5">Customer Rating</span>
                  <span className="font-extrabold text-amber-950 text-lg flex items-center gap-1">
                    <Star size={16} className="fill-amber-500 text-amber-500" />
                    {selectedWorker.rating > 0 ? selectedWorker.rating.toFixed(1) : 'N/A'}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-100 flex items-center justify-end gap-2">
              {selectedWorker.verificationStatus === 'pending' && (
                <button
                  onClick={() => {
                    handleApprove(selectedWorker.id)
                    setSelectedWorker(null)
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700"
                >
                  Approve Verification
                </button>
              )}
              <button
                onClick={() => setSelectedWorker(null)}
                className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold"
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

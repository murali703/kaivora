'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Plus,
  AlertCircle,
  FileCheck,
  Clock,
  CheckCircle,
  Upload,
  Calendar,
  X,
  MessageSquareWarning,
  Paperclip,
  Check
} from 'lucide-react'
import { BOOKINGS } from '@/lib/mock-data'

interface ComplaintItem {
  id: string
  complaintNumber: string
  type: string
  bookingRef: string
  serviceName: string
  description: string
  status: 'Under Review' | 'Investigating' | 'Resolved'
  date: string
  evidenceFile?: string | null
}

const INITIAL_COMPLAINTS: ComplaintItem[] = [
  {
    id: 'cmp-01',
    complaintNumber: 'CMP-2024-8841',
    type: 'Work quality',
    bookingRef: 'KAI-2024-001234',
    serviceName: 'Fan Installation',
    description: 'The ceiling fan regulator makes a buzzing noise at speed 3 and needs inspection.',
    status: 'Under Review',
    date: '22 Nov 2024',
    evidenceFile: 'fan_noise_audio.m4a',
  },
]

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState<ComplaintItem[]>(INITIAL_COMPLAINTS)
  const [showNewForm, setShowNewForm] = useState(false)
  const [selectedBooking, setSelectedBooking] = useState(BOOKINGS[0]?.bookingNumber || '')
  const [complaintType, setComplaintType] = useState('Work quality')
  const [description, setDescription] = useState('')
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessToast, setShowSuccessToast] = useState(false)

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFileName(e.target.files[0].name)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    setTimeout(() => {
      const selectedBkg = BOOKINGS.find(b => b.bookingNumber === selectedBooking) || BOOKINGS[0]
      const newComplaint: ComplaintItem = {
        id: `cmp-${Date.now()}`,
        complaintNumber: `CMP-2024-${Math.floor(1000 + Math.random() * 9000)}`,
        type: complaintType,
        bookingRef: selectedBooking || 'KAI-2024-001235',
        serviceName: selectedBkg?.service.name || 'General Service',
        description,
        status: 'Under Review',
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        evidenceFile: uploadedFileName,
      }

      setComplaints(prev => [newComplaint, ...prev])
      setIsSubmitting(false)
      setShowNewForm(false)
      setDescription('')
      setUploadedFileName(null)
      setShowSuccessToast(true)
      setTimeout(() => setShowSuccessToast(false), 4000)
    }, 500)
  }

  const getStatusBadge = (status: ComplaintItem['status']) => {
    switch (status) {
      case 'Under Review':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
            <Clock size={11} />
            Under Review
          </span>
        )
      case 'Investigating':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
            <FileCheck size={11} />
            Investigating
          </span>
        )
      case 'Resolved':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle size={11} />
            Resolved
          </span>
        )
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Toast Notification */}
      {showSuccessToast && (
        <div className="fixed top-20 right-4 sm:right-8 z-50 bg-[#173B35] text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-semibold animate-in slide-in-from-top duration-300">
          <Check size={16} className="text-[#E9A34A]" />
          Complaint lodged successfully. We will update you in 30 mins!
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link
            href="/support"
            className="w-10 h-10 rounded-2xl bg-white border border-gray-200/80 flex items-center justify-center text-gray-600 hover:text-[#173B35] transition-all shadow-sm"
          >
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">My Complaints</h1>
            <p className="text-xs text-gray-500">Track resolution status and raise new grievances</p>
          </div>
        </div>

        {!showNewForm && (
          <button
            onClick={() => setShowNewForm(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#173B35] hover:bg-[#205249] text-white rounded-xl text-xs font-semibold shadow-md shadow-[#173B35]/20 transition-all active:scale-95"
          >
            <Plus size={15} />
            <span>+ New Complaint</span>
          </button>
        )}
      </div>

      {/* New Complaint Form Section */}
      {showNewForm && (
        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm mb-6 animate-in fade-in zoom-in-95 duration-150">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-5">
            <div className="flex items-center gap-2">
              <MessageSquareWarning size={18} className="text-[#173B35]" />
              <h3 className="text-base font-bold text-gray-900">File a New Complaint</h3>
            </div>
            <button
              onClick={() => setShowNewForm(false)}
              className="p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100"
            >
              <X size={16} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Select Booking */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Select Booking
              </label>
              <select
                value={selectedBooking}
                onChange={e => setSelectedBooking(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:border-transparent"
              >
                {BOOKINGS.map(b => (
                  <option key={b.id} value={b.bookingNumber}>
                    #{b.bookingNumber} — {b.service.name} ({b.status})
                  </option>
                ))}
              </select>
            </div>

            {/* Complaint Type */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Complaint Type
              </label>
              <select
                value={complaintType}
                onChange={e => setComplaintType(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:border-transparent"
              >
                <option value="Work quality">Work quality</option>
                <option value="Unprofessional behavior">Unprofessional behavior</option>
                <option value="Payment issue">Payment issue</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Description of the Issue
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={e => setDescription(e.target.value)}
                required
                placeholder="Please provide details about what went wrong and how we can resolve it..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:border-transparent"
              />
            </div>

            {/* Upload Evidence */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Attach Evidence (Photos / Receipt)
              </label>
              <div className="flex items-center gap-3">
                <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl text-xs font-semibold text-gray-700 transition-colors shadow-sm">
                  <Upload size={14} className="text-gray-500" />
                  <span>Choose File</span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={handleFileUpload}
                    accept="image/*,video/*,.pdf"
                  />
                </label>
                {uploadedFileName ? (
                  <span className="text-xs text-emerald-700 font-medium flex items-center gap-1">
                    <Paperclip size={12} />
                    {uploadedFileName}
                  </span>
                ) : (
                  <span className="text-xs text-gray-400">PNG, JPG, PDF up to 10MB</span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-3">
              <button
                type="button"
                onClick={() => setShowNewForm(false)}
                className="flex-1 py-3 px-4 border border-gray-200 rounded-xl text-xs font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-3 px-4 bg-[#173B35] hover:bg-[#205047] text-white rounded-xl text-xs font-semibold transition-colors shadow-md shadow-[#173B35]/20 disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Complaints List or Empty State */}
      {complaints.length === 0 ? (
        <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center shadow-sm">
          {/* Empty state illustration */}
          <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4 border border-emerald-100">
            <svg
              className="w-10 h-10"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">No complaints filed</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto mb-6">
            All your services have been completed smoothly without issues. If you ever face an issue, file a complaint here for immediate action.
          </p>
          <button
            onClick={() => setShowNewForm(true)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#173B35] hover:bg-[#205249] text-white rounded-xl text-xs font-semibold shadow-md shadow-[#173B35]/20 transition-all"
          >
            <Plus size={14} />
            + New Complaint
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {complaints.map(complaint => (
            <div
              key={complaint.id}
              className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-6 shadow-sm hover:border-gray-200 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3.5 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-gray-900">
                    {complaint.complaintNumber}
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-gray-100 font-semibold text-gray-700">
                    {complaint.type}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400">{complaint.date}</span>
                  {getStatusBadge(complaint.status)}
                </div>
              </div>

              <div className="mt-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#173B35] mb-1.5">
                  <Calendar size={13} />
                  <span>
                    Booking Ref: #{complaint.bookingRef} ({complaint.serviceName})
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {complaint.description}
                </p>

                {complaint.evidenceFile && (
                  <div className="mt-3 flex items-center gap-1.5 text-[11px] text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg w-fit border border-gray-200/60">
                    <Paperclip size={12} className="text-gray-400" />
                    <span>Evidence attached: {complaint.evidenceFile}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

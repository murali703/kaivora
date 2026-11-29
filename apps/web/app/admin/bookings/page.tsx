'use client'

import { useState, useMemo } from 'react'
import {
  Calendar, Clock, Search, Filter, MapPin, Eye,
  CheckCircle2, AlertCircle, XCircle, ChevronRight,
  Phone, User, Check, RefreshCw, X, Shield, ArrowUpRight, DollarSign
} from 'lucide-react'
import { BOOKINGS, WORKERS } from '@/lib/mock-data'
import { formatCurrency } from '@/lib/utils'

interface BookingRecord {
  id: string
  serviceName: string
  category: string
  customerName: string
  customerPhone: string
  workerName: string
  workerPhone: string
  workerId: string
  address: string
  area: string
  date: string
  timeSlot: string
  price: number
  status: 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
  paymentStatus: 'paid' | 'pending' | 'refunded'
  otp: string
  notes?: string
}

const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: 'BKG-2026-1042',
    serviceName: 'Full Home Deep Cleaning',
    category: 'Cleaning',
    customerName: 'Priya Sundaram',
    customerPhone: '+91 98421 11223',
    workerName: 'Lakshmi Narayanan',
    workerPhone: '+91 98424 56789',
    workerId: 'wkr-04',
    address: '42, West Club Road, Near Brookefields Mall',
    area: 'Race Course',
    date: '2026-11-24',
    timeSlot: '09:00 AM - 11:00 AM',
    price: 1899,
    status: 'in_progress',
    paymentStatus: 'paid',
    otp: '4892',
    notes: '3 BHK Villa. Please carry eco-friendly floor cleaning solution.',
  },
  {
    id: 'BKG-2026-1041',
    serviceName: 'AC Deep Power Jet Service',
    category: 'AC Technician',
    customerName: 'Anand Kumar',
    customerPhone: '+91 97890 22334',
    workerName: 'Muruganandam K',
    workerPhone: '+91 98423 45678',
    workerId: 'wkr-03',
    address: '15, Alagesan Road, Opposite Forest College',
    area: 'Saibaba Colony',
    date: '2026-11-24',
    timeSlot: '11:30 AM - 01:00 PM',
    price: 799,
    status: 'confirmed',
    paymentStatus: 'paid',
    otp: '3120',
    notes: 'Split AC indoor unit water leakage.',
  },
  {
    id: 'BKG-2026-1040',
    serviceName: 'Switchboard & MCB Repair',
    category: 'Electrician',
    customerName: 'Divya Bharathi',
    customerPhone: '+91 94432 33445',
    workerName: 'Karthik Subramanian',
    workerPhone: '+91 98421 87654',
    workerId: 'wkr-01',
    address: '78, East Sambandam Road',
    area: 'RS Puram',
    date: '2026-11-24',
    timeSlot: '02:00 PM - 03:30 PM',
    price: 499,
    status: 'pending',
    paymentStatus: 'pending',
    otp: '7721',
    notes: 'Kitchen power tripping frequently.',
  },
  {
    id: 'BKG-2026-1039',
    serviceName: 'Bathroom Pipe Leakage Fix',
    category: 'Plumber',
    customerName: 'Rajesh Kannan',
    customerPhone: '+91 93601 44556',
    workerName: 'Selvaraj M',
    workerPhone: '+91 98422 34567',
    workerId: 'wkr-02',
    address: '24, Bharathi Park 7th Cross',
    area: 'Saibaba Colony',
    date: '2026-11-24',
    timeSlot: '08:30 AM - 10:00 AM',
    price: 549,
    status: 'completed',
    paymentStatus: 'paid',
    otp: '5501',
    notes: 'Concealed valve replacement done successfully.',
  },
  {
    id: 'BKG-2026-1038',
    serviceName: 'Washing Machine Drum Service',
    category: 'Appliance Repair',
    customerName: 'Meenakshi Sundaram',
    customerPhone: '+91 98433 55667',
    workerName: 'Saravanan R',
    workerPhone: '+91 98425 67890',
    workerId: 'wkr-05',
    address: '88, Avinashi Road, Near PSG Tech',
    area: 'Peelamedu',
    date: '2026-11-23',
    timeSlot: '04:00 PM - 05:30 PM',
    price: 899,
    status: 'completed',
    paymentStatus: 'paid',
    otp: '8912',
  },
  {
    id: 'BKG-2026-1037',
    serviceName: 'Water Tank Microbial Clean',
    category: 'Cleaning',
    customerName: 'Kavitha R',
    customerPhone: '+91 96554 66778',
    workerName: 'Lakshmi Narayanan',
    workerPhone: '+91 98424 56789',
    workerId: 'wkr-04',
    address: '12, Trichy Road, Opp Singanallur Bus Stand',
    area: 'Singanallur',
    date: '2026-11-23',
    timeSlot: '10:00 AM - 12:00 PM',
    price: 1299,
    status: 'cancelled',
    paymentStatus: 'refunded',
    otp: '1044',
    notes: 'Customer postponed due to family travel. Refund initiated.',
  },
  {
    id: 'BKG-2026-1036',
    serviceName: 'Inverter & Battery Wiring',
    category: 'Electrician',
    customerName: 'Venkatesh S',
    customerPhone: '+91 94888 77889',
    workerName: 'Karthik Subramanian',
    workerPhone: '+91 98421 87654',
    workerId: 'wkr-01',
    address: '3, DB Road, Flower Market Area',
    area: 'RS Puram',
    date: '2026-11-23',
    timeSlot: '01:00 PM - 02:30 PM',
    price: 650,
    status: 'completed',
    paymentStatus: 'paid',
    otp: '6241',
  },
]

export default function BookingsPage() {
  const [bookings, setBookings] = useState<BookingRecord[]>(INITIAL_BOOKINGS)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [areaFilter, setAreaFilter] = useState('all')
  const [selectedBooking, setSelectedBooking] = useState<BookingRecord | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  const handleUpdateStatus = (id: string, newStatus: BookingRecord['status']) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
    )
    if (selectedBooking?.id === id) {
      setSelectedBooking((prev) => (prev ? { ...prev, status: newStatus } : null))
    }
    showToast(`Booking ${id} status updated to ${newStatus}.`)
  }

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      const matchesSearch =
        b.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.workerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.address.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesStatus = statusFilter === 'all' || b.status === statusFilter
      const matchesArea = areaFilter === 'all' || b.area.toLowerCase() === areaFilter.toLowerCase()

      return matchesSearch && matchesStatus && matchesArea
    })
  }, [bookings, searchQuery, statusFilter, areaFilter])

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
            Bookings & Dispatches
          </h1>
          <p className="text-stone-500 text-sm mt-0.5">
            Monitor Coimbatore appointments, live dispatches, and completions
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => showToast('Syncing live GPS & service dispatches...')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-stone-200 text-stone-700 text-xs font-semibold hover:bg-stone-50 transition-all shadow-xs"
          >
            <RefreshCw size={14} className="text-stone-400" />
            <span>Refresh Feed</span>
          </button>
        </div>
      </div>

      {/* Quick Status Count Chips */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="px-4 py-2 rounded-xl bg-white border border-stone-200 text-xs font-semibold text-stone-700 shadow-sm flex items-center gap-2">
          <span>All Bookings:</span>
          <strong className="text-stone-900 font-extrabold text-sm">{bookings.length}</strong>
        </div>
        <div className="px-4 py-2 rounded-xl bg-blue-50 border border-blue-200 text-xs font-semibold text-blue-800 shadow-sm flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
          <span>In Progress:</span>
          <strong className="text-blue-950 font-extrabold text-sm">
            {bookings.filter((b) => b.status === 'in_progress').length}
          </strong>
        </div>
        <div className="px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-800 shadow-sm flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <span>Pending/Confirmed:</span>
          <strong className="text-amber-950 font-extrabold text-sm">
            {bookings.filter((b) => b.status === 'confirmed' || b.status === 'pending').length}
          </strong>
        </div>
        <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 shadow-sm flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span>Completed:</span>
          <strong className="text-emerald-950 font-extrabold text-sm">
            {bookings.filter((b) => b.status === 'completed').length}
          </strong>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={16} className="absolute inset-y-0 left-3.5 my-auto text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search booking ID, customer, partner, or area..."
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
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200 text-xs font-medium text-stone-700">
            <MapPin size={13} className="text-stone-400" />
            <span>Coimbatore Area:</span>
            <select
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
              className="bg-transparent font-semibold text-[#173B35] focus:outline-none cursor-pointer"
            >
              <option value="all">All Areas</option>
              <option value="rs puram">RS Puram</option>
              <option value="race course">Race Course</option>
              <option value="saibaba colony">Saibaba Colony</option>
              <option value="peelamedu">Peelamedu</option>
              <option value="singanallur">Singanallur</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50/80 border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500 font-bold">
                <th className="py-3.5 px-4">Booking ID</th>
                <th className="py-3.5 px-4">Service & Area</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Assigned Partner</th>
                <th className="py-3.5 px-4">Date & Time</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Amount</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-stone-400">
                    No bookings found matching your search.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((bkg) => (
                  <tr key={bkg.id} className="hover:bg-stone-50/70 transition-colors">
                    {/* ID */}
                    <td className="py-3.5 px-4 font-mono font-bold text-stone-700 whitespace-nowrap">
                      {bkg.id}
                    </td>

                    {/* Service & Area */}
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-stone-800">{bkg.serviceName}</div>
                      <div className="text-[11px] text-stone-400 flex items-center gap-1 mt-0.5">
                        <MapPin size={11} className="text-[#E9A34A]" />
                        <span>{bkg.area}</span>
                      </div>
                    </td>

                    {/* Customer */}
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-stone-800">{bkg.customerName}</div>
                      <div className="text-[11px] text-stone-400">{bkg.customerPhone}</div>
                    </td>

                    {/* Assigned Worker */}
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-stone-800">{bkg.workerName}</div>
                      <div className="text-[11px] text-stone-400">{bkg.workerPhone}</div>
                    </td>

                    {/* Schedule */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="font-semibold text-stone-700">{bkg.date}</div>
                      <div className="text-[11px] text-stone-400 flex items-center gap-1">
                        <Clock size={11} />
                        <span>{bkg.timeSlot}</span>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4 text-center">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          bkg.status === 'completed'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : bkg.status === 'in_progress'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200 animate-pulse'
                            : bkg.status === 'confirmed'
                            ? 'bg-teal-50 text-teal-700 border border-teal-200'
                            : bkg.status === 'pending'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}
                      >
                        {bkg.status.replace('_', ' ')}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="py-3.5 px-4 text-right font-bold text-stone-900 whitespace-nowrap">
                      {formatCurrency(bkg.price)}
                    </td>

                    {/* Action */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedBooking(bkg)}
                        className="px-2.5 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-[#173B35] font-semibold text-xs transition-colors"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer info */}
        <div className="p-4 bg-stone-50/50 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <div>
            Showing <strong className="text-stone-800">{filteredBookings.length}</strong> bookings
          </div>
          <div>Coimbatore Operations Center • Real-time dispatching</div>
        </div>
      </div>

      {/* Booking Detail Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-stone-200 relative animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedBooking(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100"
            >
              <X size={18} />
            </button>

            <div className="border-b border-stone-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-stone-400">
                  {selectedBooking.id}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    selectedBooking.status === 'completed'
                      ? 'bg-emerald-50 text-emerald-700'
                      : selectedBooking.status === 'in_progress'
                      ? 'bg-blue-50 text-blue-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {selectedBooking.status.replace('_', ' ')}
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#173B35] mt-1">
                {selectedBooking.serviceName}
              </h2>
              <div className="text-xs text-stone-500 mt-0.5">
                Category: <strong>{selectedBooking.category}</strong>
              </div>
            </div>

            <div className="py-4 space-y-4 text-xs">
              {/* Address */}
              <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-100 space-y-1">
                <span className="text-stone-400 block font-semibold text-[11px]">
                  Customer Service Address
                </span>
                <div className="font-bold text-stone-800 text-sm">
                  {selectedBooking.customerName} ({selectedBooking.customerPhone})
                </div>
                <div className="text-stone-600 flex items-start gap-1">
                  <MapPin size={13} className="text-[#E9A34A] mt-0.5 flex-shrink-0" />
                  <span>
                    {selectedBooking.address}, {selectedBooking.area}, Coimbatore
                  </span>
                </div>
              </div>

              {/* Partner */}
              <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-100 space-y-1">
                <span className="text-stone-400 block font-semibold text-[11px]">
                  Assigned Service Professional
                </span>
                <div className="font-bold text-stone-800 text-sm">
                  {selectedBooking.workerName}
                </div>
                <div className="text-stone-600 flex items-center gap-1">
                  <Phone size={13} className="text-stone-400" />
                  <span>{selectedBooking.workerPhone}</span>
                </div>
              </div>

              {/* Schedule and OTP */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                  <span className="text-stone-400 block mb-0.5 text-[11px]">Schedule</span>
                  <span className="font-bold text-stone-800 block">{selectedBooking.date}</span>
                  <span className="text-stone-500 text-[11px]">{selectedBooking.timeSlot}</span>
                </div>
                <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200">
                  <span className="text-amber-800 block mb-0.5 text-[11px] font-semibold">
                    Customer Start OTP
                  </span>
                  <span className="font-mono text-xl font-black text-amber-950 tracking-wider">
                    {selectedBooking.otp}
                  </span>
                </div>
              </div>

              {/* Price and Payment */}
              <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-100 flex items-center justify-between">
                <div>
                  <span className="text-emerald-800 text-[11px] font-semibold block">
                    Total Amount
                  </span>
                  <span className="text-xl font-extrabold text-emerald-950">
                    {formatCurrency(selectedBooking.price)}
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800">
                  Payment: {selectedBooking.paymentStatus}
                </span>
              </div>

              {/* Notes */}
              {selectedBooking.notes && (
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-100 text-stone-600">
                  <strong className="text-stone-800 block mb-1">Customer / Worker Notes:</strong>
                  <span>{selectedBooking.notes}</span>
                </div>
              )}

              {/* Update Status Controls */}
              <div className="pt-2">
                <label className="block text-stone-700 font-bold mb-2">Change Status:</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleUpdateStatus(selectedBooking.id, 'confirmed')}
                    className="px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold text-xs"
                  >
                    Set Confirmed
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedBooking.id, 'in_progress')}
                    className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 font-semibold text-xs"
                  >
                    Set In Progress
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedBooking.id, 'completed')}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                  >
                    Mark Completed
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(selectedBooking.id, 'cancelled')}
                    className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 font-semibold text-xs"
                  >
                    Cancel Booking
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-100 flex items-center justify-end">
              <button
                onClick={() => setSelectedBooking(null)}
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

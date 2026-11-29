'use client'

import { useState, useMemo } from 'react'
import {
  Users, Search, Download, Filter, Eye, Ban, CheckCircle,
  Phone, Mail, MapPin, Calendar, X, ChevronLeft, ChevronRight,
  TrendingUp, ShieldAlert, Check
} from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'

interface Customer {
  id: string
  name: string
  email: string
  phone: string
  city: string
  area: string
  totalBookings: number
  totalSpend: number
  lastBookingDate: string
  lastBookingService: string
  joinedDate: string
  status: 'active' | 'inactive' | 'blocked'
}

const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'CUST-10492',
    name: 'Priya Venkatesh',
    email: 'priya.v@gmail.com',
    phone: '+91 98421 54321',
    city: 'Coimbatore',
    area: 'RS Puram',
    totalBookings: 18,
    totalSpend: 11450,
    lastBookingDate: '2026-11-24',
    lastBookingService: 'AC Service (1 Ton)',
    joinedDate: '2024-03-12',
    status: 'active',
  },
  {
    id: 'CUST-10491',
    name: 'Suresh Babu',
    email: 'suresh.babu@outlook.com',
    phone: '+91 94432 10987',
    city: 'Coimbatore',
    area: 'Peelamedu',
    totalBookings: 12,
    totalSpend: 7890,
    lastBookingDate: '2026-11-22',
    lastBookingService: 'Pipe Leak Fix',
    joinedDate: '2024-04-18',
    status: 'active',
  },
  {
    id: 'CUST-10490',
    name: 'Lakshmi Krishnan',
    email: 'lakshmi.k@gmail.com',
    phone: '+91 98940 76543',
    city: 'Coimbatore',
    area: 'Saibaba Colony',
    totalBookings: 9,
    totalSpend: 4230,
    lastBookingDate: '2026-11-20',
    lastBookingService: 'Switch Board Repair',
    joinedDate: '2024-06-05',
    status: 'active',
  },
  {
    id: 'CUST-10489',
    name: 'Arun Prakash',
    email: 'arun.prakash@gmail.com',
    phone: '+91 98421 56789',
    city: 'Coimbatore',
    area: 'Gandhipuram',
    totalBookings: 15,
    totalSpend: 14200,
    lastBookingDate: '2026-11-19',
    lastBookingService: 'Full Home Cleaning',
    joinedDate: '2024-01-20',
    status: 'active',
  },
  {
    id: 'CUST-10488',
    name: 'Karthik Raja',
    email: 'karthik.raja@corp.in',
    phone: '+91 97890 23456',
    city: 'Coimbatore',
    area: 'Race Course',
    totalBookings: 24,
    totalSpend: 28950,
    lastBookingDate: '2026-11-25',
    lastBookingService: 'Deep Sofa Cleaning',
    joinedDate: '2023-11-10',
    status: 'active',
  },
  {
    id: 'CUST-10487',
    name: 'Divya Meenakshi',
    email: 'divya.meenakshi@gmail.com',
    phone: '+91 96550 87654',
    city: 'Coimbatore',
    area: 'Vadavalli',
    totalBookings: 7,
    totalSpend: 3850,
    lastBookingDate: '2026-11-18',
    lastBookingService: 'Fan Installation',
    joinedDate: '2024-07-22',
    status: 'active',
  },
  {
    id: 'CUST-10486',
    name: 'Ananth Subramaniam',
    email: 'ananth.subramanian@gmail.com',
    phone: '+91 94860 12345',
    city: 'Coimbatore',
    area: 'Singanallur',
    totalBookings: 11,
    totalSpend: 8640,
    lastBookingDate: '2026-11-14',
    lastBookingService: 'Washing Machine Repair',
    joinedDate: '2024-05-14',
    status: 'active',
  },
  {
    id: 'CUST-10485',
    name: 'Soundarya S',
    email: 'soundarya.s@yahoo.com',
    phone: '+91 99440 98765',
    city: 'Coimbatore',
    area: 'Ramanathapuram',
    totalBookings: 5,
    totalSpend: 2900,
    lastBookingDate: '2026-11-08',
    lastBookingService: 'Door Lock Replacement',
    joinedDate: '2024-08-30',
    status: 'inactive',
  },
  {
    id: 'CUST-10484',
    name: 'Vigneshwaran K',
    email: 'vignesh.k@gmail.com',
    phone: '+91 98430 45678',
    city: 'Coimbatore',
    area: 'Hopes College',
    totalBookings: 3,
    totalSpend: 1650,
    lastBookingDate: '2026-10-28',
    lastBookingService: 'Tap Repair',
    joinedDate: '2024-09-12',
    status: 'inactive',
  },
  {
    id: 'CUST-10483',
    name: 'Meera Nambiar',
    email: 'meera.nambiar@gmail.com',
    phone: '+91 97910 65432',
    city: 'Coimbatore',
    area: 'Town Hall',
    totalBookings: 14,
    totalSpend: 9800,
    lastBookingDate: '2026-11-21',
    lastBookingService: 'RO Filter Replacement',
    joinedDate: '2024-02-17',
    status: 'active',
  },
]

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive' | 'blocked'>('all')
  const [cityFilter, setCityFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('all')
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [notification, setNotification] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setNotification(msg)
    setTimeout(() => setNotification(null), 3000)
  }

  const toggleBlockStatus = (id: string) => {
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const newStatus = c.status === 'blocked' ? 'active' : 'blocked'
          showToast(`${c.name} has been ${newStatus === 'blocked' ? 'blocked' : 'unblocked'}.`)
          return { ...c, status: newStatus }
        }
        return c
      })
    )
  }

  const exportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'ID,Name,Phone,Email,City,Area,TotalBookings,TotalSpend,Status\n' +
      customers
        .map(
          (c) =>
            `${c.id},"${c.name}",${c.phone},${c.email},${c.city},${c.area},${c.totalBookings},${c.totalSpend},${c.status}`
        )
        .join('\n')
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', `kaivora_customers_${new Date().toISOString().slice(0, 10)}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    showToast('Customer directory exported as CSV.')
  }

  const filteredCustomers = useMemo(() => {
    return customers.filter((c) => {
      const matchesSearch =
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.phone.includes(searchQuery) ||
        c.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.id.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesStatus = statusFilter === 'all' || c.status === statusFilter
      const matchesCity = cityFilter === 'all' || c.city.toLowerCase() === cityFilter.toLowerCase()

      return matchesSearch && matchesStatus && matchesCity
    })
  }, [customers, searchQuery, statusFilter, cityFilter])

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Toast Notification */}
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
            Customers
          </h1>
          <p className="text-stone-500 text-sm mt-0.5">
            Manage customer accounts, bookings history, and account standing
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportCSV}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone-200 bg-white text-stone-700 text-sm font-semibold hover:bg-stone-50 hover:text-[#173B35] transition-all shadow-sm"
          >
            <Download size={16} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Summary Chips */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="px-4 py-2 rounded-xl bg-white border border-stone-200 text-xs font-semibold text-stone-700 shadow-sm flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-stone-400" />
          <span>Total:</span>
          <strong className="text-stone-900 font-extrabold text-sm">12,847</strong>
        </div>
        <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 shadow-sm flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span>Active:</span>
          <strong className="text-emerald-950 font-extrabold text-sm">11,203</strong>
        </div>
        <div className="px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-800 shadow-sm flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <span>Inactive:</span>
          <strong className="text-amber-950 font-extrabold text-sm">1,644</strong>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={18} className="absolute inset-y-0 left-3.5 my-auto text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, phone (+91), locality or ID..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50/50 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:bg-white transition-all"
          />
        </div>

        {/* Dropdowns */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200 text-xs font-medium text-stone-700">
            <Filter size={14} className="text-stone-400" />
            <span>Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-transparent font-semibold text-[#173B35] focus:outline-none cursor-pointer"
            >
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200 text-xs font-medium text-stone-700">
            <span>City:</span>
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="bg-transparent font-semibold text-[#173B35] focus:outline-none cursor-pointer"
            >
              <option value="all">All Cities</option>
              <option value="coimbatore">Coimbatore</option>
              <option value="tiruppur">Tiruppur</option>
              <option value="salem">Salem</option>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200 text-xs font-medium text-stone-700">
            <span>Joined:</span>
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="bg-transparent font-semibold text-[#173B35] focus:outline-none cursor-pointer"
            >
              <option value="all">All Time</option>
              <option value="this-month">This Month</option>
              <option value="this-year">This Year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50/80 border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500 font-bold">
                <th className="py-3.5 px-4"># ID</th>
                <th className="py-3.5 px-4">Name & Contact</th>
                <th className="py-3.5 px-4">Phone</th>
                <th className="py-3.5 px-4">City / Area</th>
                <th className="py-3.5 px-4 text-center">Total Bookings</th>
                <th className="py-3.5 px-4">Last Booking</th>
                <th className="py-3.5 px-4 text-center">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs">
              {filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-stone-400">
                    No customers found matching the search criteria.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((cust) => {
                  const initials = cust.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase()

                  return (
                    <tr key={cust.id} className="hover:bg-stone-50/70 transition-colors">
                      {/* ID */}
                      <td className="py-3.5 px-4 font-mono font-bold text-stone-600">
                        {cust.id}
                      </td>

                      {/* Name & Contact */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#173B35] text-[#E9A34A] font-black text-xs flex items-center justify-center flex-shrink-0">
                            {initials}
                          </div>
                          <div>
                            <div className="font-bold text-stone-800 text-sm">
                              {cust.name}
                            </div>
                            <div className="text-[11px] text-stone-400">{cust.email}</div>
                          </div>
                        </div>
                      </td>

                      {/* Phone */}
                      <td className="py-3.5 px-4 font-medium text-stone-700 whitespace-nowrap">
                        {cust.phone}
                      </td>

                      {/* City */}
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-stone-800">{cust.city}</div>
                        <div className="text-[11px] text-stone-400">{cust.area}</div>
                      </td>

                      {/* Total Bookings */}
                      <td className="py-3.5 px-4 text-center">
                        <span className="inline-block px-2.5 py-1 rounded-lg bg-stone-100 font-extrabold text-stone-800">
                          {cust.totalBookings}
                        </span>
                      </td>

                      {/* Last Booking */}
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-stone-800 truncate max-w-[150px]">
                          {cust.lastBookingService}
                        </div>
                        <div className="text-[11px] text-stone-400">
                          {formatDate(cust.lastBookingDate)}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold capitalize ${
                            cust.status === 'active'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : cust.status === 'inactive'
                              ? 'bg-stone-100 text-stone-600 border border-stone-200'
                              : 'bg-red-50 text-red-700 border border-red-200'
                          }`}
                        >
                          {cust.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => setSelectedCustomer(cust)}
                            className="px-2.5 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-[#173B35] font-semibold text-xs transition-colors"
                          >
                            View
                          </button>
                          <button
                            onClick={() => toggleBlockStatus(cust.id)}
                            className={`px-2.5 py-1.5 rounded-lg font-semibold text-xs transition-colors ${
                              cust.status === 'blocked'
                                ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                                : 'bg-red-50 text-red-700 hover:bg-red-100'
                            }`}
                          >
                            {cust.status === 'blocked' ? 'Unblock' : 'Block'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 bg-stone-50/50 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <div>
            Showing <strong className="text-stone-800">1-{filteredCustomers.length}</strong> of{' '}
            <strong className="text-stone-800">12,847</strong> registered customers
          </div>
          <div className="flex items-center gap-1">
            <button
              disabled
              className="p-1.5 rounded-lg border border-stone-200 bg-white text-stone-300 cursor-not-allowed"
            >
              <ChevronLeft size={16} />
            </button>
            <button className="px-3 py-1.5 rounded-lg bg-[#173B35] text-white font-bold text-xs">
              1
            </button>
            <button className="px-3 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 font-semibold text-xs">
              2
            </button>
            <button className="px-3 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 font-semibold text-xs">
              3
            </button>
            <span className="px-1 text-stone-400">...</span>
            <button className="px-3 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-stone-700 font-semibold text-xs">
              1,285
            </button>
            <button className="p-1.5 rounded-lg border border-stone-200 bg-white text-stone-700 hover:bg-stone-50">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Customer Detail Drawer Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-stone-200 relative animate-in fade-in zoom-in-95">
            <button
              onClick={() => setSelectedCustomer(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-4 border-b border-stone-100 pb-5">
              <div className="w-14 h-14 rounded-2xl bg-[#173B35] text-[#E9A34A] font-extrabold text-xl flex items-center justify-center shadow-md">
                {selectedCustomer.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#173B35]">{selectedCustomer.name}</h3>
                <p className="text-xs text-stone-400">ID: {selectedCustomer.id} • Registered customer</p>
                <div className="mt-1">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      selectedCustomer.status === 'active'
                        ? 'bg-emerald-50 text-emerald-700'
                        : selectedCustomer.status === 'inactive'
                        ? 'bg-stone-100 text-stone-600'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {selectedCustomer.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="py-4 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                  <span className="text-stone-400 block mb-0.5">Phone Number</span>
                  <span className="font-bold text-stone-800 text-sm">{selectedCustomer.phone}</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                  <span className="text-stone-400 block mb-0.5">Email Address</span>
                  <span className="font-bold text-stone-800 truncate block">{selectedCustomer.email}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                <span className="text-stone-400 block mb-0.5">Primary Location</span>
                <span className="font-bold text-stone-800">
                  {selectedCustomer.area}, {selectedCustomer.city}, Tamil Nadu
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100">
                  <span className="text-emerald-700 block mb-0.5">Lifetime Bookings</span>
                  <span className="font-extrabold text-emerald-950 text-lg">
                    {selectedCustomer.totalBookings} Completed
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-100">
                  <span className="text-amber-700 block mb-0.5">Total Spend</span>
                  <span className="font-extrabold text-amber-950 text-lg">
                    {formatCurrency(selectedCustomer.totalSpend)}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-stone-50 border border-stone-100">
                <span className="text-stone-400 block mb-0.5">Recent Service Requested</span>
                <span className="font-bold text-stone-800 text-sm">
                  {selectedCustomer.lastBookingService}
                </span>
                <span className="text-stone-400 block text-[11px] mt-0.5">
                  Ordered on {formatDate(selectedCustomer.lastBookingDate)}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-100 flex items-center justify-end gap-2">
              <button
                onClick={() => {
                  toggleBlockStatus(selectedCustomer.id)
                  setSelectedCustomer(null)
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold ${
                  selectedCustomer.status === 'blocked'
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-red-600 text-white hover:bg-red-700'
                }`}
              >
                {selectedCustomer.status === 'blocked' ? 'Unblock Customer' : 'Block Customer'}
              </button>
              <button
                onClick={() => setSelectedCustomer(null)}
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

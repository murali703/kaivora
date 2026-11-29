'use client'

import { useState, useMemo } from 'react'
import {
  Wrench, Plus, Search, Filter, Edit2, Trash2,
  CheckCircle2, AlertCircle, Eye, Tag, Clock,
  ToggleLeft, ToggleRight, X, Check, ArrowRight
} from 'lucide-react'
import { SERVICES, SERVICE_CATEGORIES } from '@/lib/mock-data'
import { formatCurrency } from '@/lib/utils'

interface ServiceRecord {
  id: string
  name: string
  categoryId: string
  categoryName: string
  price: number
  pricingType: 'fixed' | 'starting_at' | 'per_hour'
  durationMinutes: number
  rating: number
  reviewsCount: number
  isActive: boolean
  description: string
  features: string[]
}

const INITIAL_SERVICES: ServiceRecord[] = SERVICES.map((s) => ({
  id: s.id,
  name: s.name,
  categoryId: s.categoryId,
  categoryName: SERVICE_CATEGORIES.find((c) => c.id === s.categoryId)?.name || 'General',
  price: s.basePrice,
  pricingType: (s.priceUnit === 'fixed' ? 'fixed' : s.priceUnit === 'per_hour' ? 'per_hour' : 'starting_at') as 'fixed' | 'starting_at' | 'per_hour',
  durationMinutes: s.estimatedDuration,
  rating: 4.7,
  reviewsCount: Math.floor(Math.random() * 100) + 20,
  isActive: true,
  description: `Professional ${s.name.toLowerCase()} service by certified Kaivora partners.`,
  features: ['30-Day Service Guarantee', 'Verified Professional', 'Safety Inspected'],
}))

export default function ServicesPage() {
  const [services, setServices] = useState<ServiceRecord[]>(INITIAL_SERVICES)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingService, setEditingService] = useState<ServiceRecord | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    categoryId: 'cat-01',
    price: 499,
    pricingType: 'fixed' as const,
    durationMinutes: 60,
    description: '',
  })

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  const handleToggleActive = (id: string) => {
    setServices((prev) =>
      prev.map((s) => {
        if (s.id === id) {
          const nextState = !s.isActive
          showToast(`Service "${s.name}" is now ${nextState ? 'Active' : 'Hidden from customers'}.`)
          return { ...s, isActive: nextState }
        }
        return s
      })
    )
  }

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name) return

    const categoryObj = SERVICE_CATEGORIES.find((c) => c.id === formData.categoryId)
    const newService: ServiceRecord = {
      id: `srv-${String(services.length + 1).padStart(2, '0')}`,
      name: formData.name,
      categoryId: formData.categoryId,
      categoryName: categoryObj?.name || 'General',
      price: Number(formData.price),
      pricingType: formData.pricingType,
      durationMinutes: Number(formData.durationMinutes),
      rating: 5.0,
      reviewsCount: 0,
      isActive: true,
      description: formData.description || 'Professional service by certified Kaivora partner.',
      features: ['30-Day Service Guarantee', 'Verified Professional', 'Safety Inspected'],
    }

    setServices((prev) => [newService, ...prev])
    setIsAddModalOpen(false)
    setFormData({
      name: '',
      categoryId: 'cat-01',
      price: 499,
      pricingType: 'fixed',
      durationMinutes: 60,
      description: '',
    })
    showToast(`New service "${newService.name}" created and added to catalog.`)
  }

  const filteredServices = useMemo(() => {
    return services.filter((s) => {
      const matchesSearch =
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.id.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCat = selectedCategory === 'all' || s.categoryId === selectedCategory

      return matchesSearch && matchesCat
    })
  }, [services, searchQuery, selectedCategory])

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
            Service Catalog
          </h1>
          <p className="text-stone-500 text-sm mt-0.5">
            Configure home service offerings, pricing tiers, and warranty packages
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#173B35] text-white text-xs font-bold hover:bg-[#1f4c44] transition-all shadow-sm"
        >
          <Plus size={16} className="text-[#E9A34A]" />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Category Pills & Search */}
      <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={16} className="absolute inset-y-0 left-3.5 my-auto text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search service name, description or ID..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50/50 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:bg-white transition-all"
          />
        </div>

        {/* Category filter */}
        <div className="flex items-center gap-2 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200 text-xs font-medium text-stone-700">
          <Tag size={13} className="text-stone-400" />
          <span>Category:</span>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-transparent font-semibold text-[#173B35] focus:outline-none cursor-pointer"
          >
            <option value="all">All Categories ({services.length})</option>
            {SERVICE_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            className={`bg-white rounded-2xl border p-5 shadow-sm transition-all flex flex-col justify-between ${
              service.isActive
                ? 'border-stone-200 hover:border-stone-300'
                : 'border-stone-200 opacity-60 bg-stone-50/50'
            }`}
          >
            <div>
              {/* Top Row: Category and Active Status */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-2.5 py-1 rounded-md bg-[#173B35]/10 text-[#173B35] font-bold text-[11px]">
                  {service.categoryName}
                </span>

                <button
                  onClick={() => handleToggleActive(service.id)}
                  className={`text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                    service.isActive ? 'text-emerald-700' : 'text-stone-400'
                  }`}
                  title={service.isActive ? 'Click to deactivate' : 'Click to activate'}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      service.isActive ? 'bg-emerald-500' : 'bg-stone-300'
                    }`}
                  />
                  <span>{service.isActive ? 'Active' : 'Disabled'}</span>
                </button>
              </div>

              {/* Service Title */}
              <h3 className="font-bold text-stone-900 text-base mb-1">{service.name}</h3>
              <p className="text-xs text-stone-500 line-clamp-2 mb-3">{service.description}</p>

              {/* Features Pill */}
              <div className="space-y-1 mb-4">
                {service.features.slice(0, 2).map((f, i) => (
                  <div key={i} className="text-[11px] text-stone-600 flex items-center gap-1.5">
                    <CheckCircle2 size={12} className="text-emerald-600 flex-shrink-0" />
                    <span className="truncate">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Row: Price, Duration, and Actions */}
            <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-stone-400 uppercase font-semibold block">
                  {service.pricingType === 'fixed'
                    ? 'Fixed Price'
                    : service.pricingType === 'starting_at'
                    ? 'Starts at'
                    : 'Per Hour'}
                </span>
                <span className="text-lg font-black text-stone-900">
                  {formatCurrency(service.price)}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-stone-500 flex items-center gap-1 bg-stone-50 px-2 py-1 rounded-lg border border-stone-200">
                  <Clock size={12} />
                  <span>{service.durationMinutes}m</span>
                </span>
                <button
                  onClick={() => handleToggleActive(service.id)}
                  className="px-2.5 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 text-stone-700 font-semibold text-xs"
                >
                  {service.isActive ? 'Disable' : 'Enable'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Service Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200 relative animate-in fade-in zoom-in-95">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100"
            >
              <X size={18} />
            </button>

            <h3 className="text-xl font-bold text-[#173B35] mb-1">Add New Service</h3>
            <p className="text-xs text-stone-500 mb-5">
              Publish a new home service package for Coimbatore customers.
            </p>

            <form onSubmit={handleSaveService} className="space-y-4 text-xs">
              <div>
                <label className="block text-stone-700 font-semibold mb-1">Service Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Sofa Shampoo & Steam Sanitization"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#173B35] text-stone-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Category</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#173B35] text-stone-900 bg-white"
                  >
                    {SERVICE_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Price (₹ INR)</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    min="99"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#173B35] text-stone-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Pricing Model</label>
                  <select
                    value={formData.pricingType}
                    onChange={(e) => setFormData({ ...formData, pricingType: e.target.value as any })}
                    className="w-full px-3 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#173B35] text-stone-900 bg-white"
                  >
                    <option value="fixed">Fixed Rate</option>
                    <option value="starting_at">Starting At</option>
                    <option value="per_hour">Per Hour</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Est. Duration (Mins)</label>
                  <input
                    type="number"
                    value={formData.durationMinutes}
                    onChange={(e) =>
                      setFormData({ ...formData, durationMinutes: Number(e.target.value) })
                    }
                    min="15"
                    step="15"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#173B35] text-stone-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">Service Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe inclusions, tools used, and safety measures..."
                  rows={3}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-[#173B35] text-stone-900"
                />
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
                  Save & Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

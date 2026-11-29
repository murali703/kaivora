'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Plus,
  Home,
  Building,
  MapPin,
  Check,
  MoreVertical,
  Edit2,
  Trash2,
  X,
  MapPinOff,
  Navigation
} from 'lucide-react'
import { DEMO_USER, COIMBATORE_AREAS } from '@/lib/mock-data'

interface AddressItem {
  id: string
  label: string
  line1: string
  line2?: string
  area: string
  city: string
  state: string
  pincode: string
  isDefault: boolean
}

export default function SavedAddressesPage() {
  const [addresses, setAddresses] = useState<AddressItem[]>(DEMO_USER.savedAddresses)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    label: 'Home',
    line1: '',
    line2: '',
    area: COIMBATORE_AREAS[0] || 'RS Puram',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    pincode: '641002',
    isDefault: false,
  })

  const openAddModal = () => {
    setEditingId(null)
    setFormData({
      label: 'Home',
      line1: '',
      line2: '',
      area: COIMBATORE_AREAS[0] || 'RS Puram',
      city: 'Coimbatore',
      state: 'Tamil Nadu',
      pincode: '641002',
      isDefault: addresses.length === 0,
    })
    setIsModalOpen(true)
  }

  const openEditModal = (addr: AddressItem) => {
    setEditingId(addr.id)
    setFormData({
      label: addr.label,
      line1: addr.line1,
      line2: addr.line2 || '',
      area: addr.area,
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode,
      isDefault: addr.isDefault,
    })
    setIsModalOpen(true)
  }

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingId) {
      setAddresses(prev => {
        const updated = prev.map(a => {
          if (a.id === editingId) {
            return {
              ...a,
              ...formData,
            }
          }
          if (formData.isDefault) {
            return { ...a, isDefault: false }
          }
          return a
        })
        return updated
      })
    } else {
      const newAddress: AddressItem = {
        id: `addr-${Date.now()}`,
        ...formData,
      }

      setAddresses(prev => {
        if (newAddress.isDefault || prev.length === 0) {
          newAddress.isDefault = true
          return [...prev.map(a => ({ ...a, isDefault: false })), newAddress]
        }
        return [...prev, newAddress]
      })
    }

    setIsModalOpen(false)
  }

  const handleSetDefault = (id: string) => {
    setAddresses(prev =>
      prev.map(addr => ({
        ...addr,
        isDefault: addr.id === id,
      }))
    )
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this address?')) {
      setAddresses(prev => {
        const filtered = prev.filter(addr => addr.id !== id)
        if (filtered.length > 0 && !filtered.some(a => a.isDefault)) {
          filtered[0].isDefault = true
        }
        return filtered
      })
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header with back button */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link
            href="/profile"
            className="w-10 h-10 rounded-2xl bg-white border border-gray-200/80 flex items-center justify-center text-gray-600 hover:text-[#173B35] hover:border-[#173B35]/30 transition-all shadow-sm"
          >
            <ArrowLeft size={18} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Saved Addresses</h1>
            <p className="text-xs text-gray-500">Manage your service delivery locations</p>
          </div>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-1.5 px-4 py-2 bg-[#173B35] hover:bg-[#205249] text-white rounded-xl text-sm font-semibold shadow-md shadow-[#173B35]/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus size={16} />
          <span>+ Add</span>
        </button>
      </div>

      {/* Address List or Empty State */}
      {addresses.length === 0 ? (
        <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#173B35]/5 text-[#173B35] flex items-center justify-center mx-auto mb-4">
            <MapPinOff size={28} />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">No saved addresses</h3>
          <p className="text-sm text-gray-500 max-w-sm mx-auto mb-6">
            You don't have any saved locations yet. Add your home or office address for faster booking.
          </p>
          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#173B35] hover:bg-[#205249] text-white rounded-xl text-sm font-semibold shadow-md shadow-[#173B35]/20 transition-all"
          >
            <Plus size={16} />
            Add New Address
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {addresses.map((addr) => {
            const isHome = addr.label.toLowerCase() === 'home'
            const isOffice = addr.label.toLowerCase() === 'office'

            return (
              <div
                key={addr.id}
                className={`bg-white rounded-3xl border transition-all p-5 shadow-sm relative overflow-hidden ${
                  addr.isDefault
                    ? 'border-[#173B35]/30 ring-1 ring-[#173B35]/10'
                    : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                {/* Default indicator stripe */}
                {addr.isDefault && (
                  <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-[#173B35]" />
                )}

                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    {/* Icon based on label */}
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        addr.isDefault
                          ? 'bg-[#173B35] text-white shadow-md shadow-[#173B35]/20'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {isHome ? (
                        <Home size={20} />
                      ) : isOffice ? (
                        <Building size={20} />
                      ) : (
                        <MapPin size={20} />
                      )}
                    </div>

                    <div>
                      {/* Label chip and default badge */}
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-gray-900 text-base">
                          {addr.label}
                        </span>
                        {addr.isDefault && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#173B35]/10 text-[#173B35]">
                            <Check size={11} className="stroke-[3]" />
                            Default
                          </span>
                        )}
                      </div>

                      {/* Address Lines */}
                      <p className="text-sm font-medium text-gray-700">{addr.line1}</p>
                      {addr.line2 && (
                        <p className="text-xs text-gray-500 mt-0.5">{addr.line2}</p>
                      )}
                      <p className="text-xs font-semibold text-gray-600 mt-1">
                        {addr.area}, {addr.city} — {addr.pincode}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    {!addr.isDefault ? (
                      <button
                        onClick={() => handleSetDefault(addr.id)}
                        className="text-xs font-semibold text-gray-600 hover:text-[#173B35] transition-colors"
                      >
                        Set Default
                      </button>
                    ) : (
                      <span className="text-xs font-medium text-emerald-700 flex items-center gap-1">
                        <Check size={13} />
                        Primary delivery address
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEditModal(addr)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-gray-700 hover:text-[#173B35] hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <Edit2 size={13} />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(addr.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={13} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Floating / Bottom Sheet trigger button */}
      <div className="mt-8">
        <button
          onClick={openAddModal}
          className="w-full py-4 bg-white border-2 border-dashed border-gray-300 hover:border-[#173B35] rounded-3xl font-semibold text-sm text-[#173B35] hover:bg-[#173B35]/5 flex items-center justify-center gap-2 transition-all shadow-sm"
        >
          <Plus size={18} />
          Add New Address
        </button>
      </div>

      {/* Add / Edit Address Bottom Sheet / Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-gray-100 max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom sm:slide-in-from-bottom-4 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Navigation size={18} className="text-[#173B35]" />
                <h3 className="text-lg font-bold text-gray-900">
                  {editingId ? 'Edit Address' : 'Add New Address'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveAddress} className="mt-5 space-y-4">
              {/* Label Selector Chip Buttons */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                  Address Type
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Home', 'Office', 'Other'].map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, label: type }))}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 transition-all ${
                        formData.label === type
                          ? 'bg-[#173B35] text-white border-[#173B35] shadow-sm'
                          : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {type === 'Home' && <Home size={14} />}
                      {type === 'Office' && <Building size={14} />}
                      {type === 'Other' && <MapPin size={14} />}
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Address Line 1 */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Flat / House / Building Details
                </label>
                <input
                  type="text"
                  placeholder="e.g. 42, Nehru Street, Block B"
                  value={formData.line1}
                  onChange={e => setFormData(prev => ({ ...prev, line1: e.target.value }))}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:border-transparent"
                />
              </div>

              {/* Address Line 2 */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Landmark / Street (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Near Nilgiris Supermarket"
                  value={formData.line2}
                  onChange={e => setFormData(prev => ({ ...prev, line2: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:border-transparent"
                />
              </div>

              {/* Area Dropdown & Pincode */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                    Area / Locality
                  </label>
                  <select
                    value={formData.area}
                    onChange={e => setFormData(prev => ({ ...prev, area: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:border-transparent"
                  >
                    {COIMBATORE_AREAS.map(area => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                    Pincode
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={formData.pincode}
                    onChange={e => setFormData(prev => ({ ...prev, pincode: e.target.value }))}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:border-transparent"
                  />
                </div>
              </div>

              {/* City & State (prefilled) */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    City
                  </label>
                  <input
                    type="text"
                    disabled
                    value={formData.city}
                    className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 text-gray-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    State
                  </label>
                  <input
                    type="text"
                    disabled
                    value={formData.state}
                    className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 text-gray-500 text-sm"
                  />
                </div>
              </div>

              {/* Set as Default checkbox */}
              <div className="pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formData.isDefault}
                    onChange={e => setFormData(prev => ({ ...prev, isDefault: e.target.checked }))}
                    className="w-4 h-4 rounded text-[#173B35] focus:ring-[#173B35] border-gray-300"
                  />
                  <span className="text-xs font-semibold text-gray-700">
                    Make this my default service address
                  </span>
                </label>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 px-4 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 bg-[#173B35] hover:bg-[#205249] text-white rounded-xl text-sm font-semibold transition-colors shadow-md shadow-[#173B35]/20"
                >
                  {editingId ? 'Update Address' : 'Save Address'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  User,
  Phone,
  Mail,
  MapPin,
  Bell,
  Globe,
  HelpCircle,
  AlertCircle,
  ShieldCheck,
  FileText,
  ChevronRight,
  LogOut,
  Calendar,
  Star,
  Clock,
  CheckCircle2,
  X,
  Edit2
} from 'lucide-react'
import { DEMO_USER } from '@/lib/mock-data'

export default function ProfilePage() {
  const router = useRouter()
  const [showEditModal, setShowEditModal] = useState(false)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  const [userData, setUserData] = useState({
    name: DEMO_USER.name,
    phone: DEMO_USER.phone,
    email: DEMO_USER.email,
  })

  const [editForm, setEditForm] = useState({
    name: userData.name,
    email: userData.email,
  })

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    setUserData(prev => ({
      ...prev,
      name: editForm.name,
      email: editForm.email,
    }))
    setShowEditModal(false)
  }

  const handleLogout = () => {
    router.push('/login')
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Profile Header Card */}
      <div className="bg-white rounded-3xl border border-gray-100/80 shadow-sm p-6 sm:p-8 mb-6 relative overflow-hidden">
        {/* Subtle decorative background gradient */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#173B35]/5 via-[#E9A34A]/5 to-transparent rounded-full blur-2xl pointer-events-none" />

        <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-5">
          {/* Large Initials Avatar */}
          <div className="relative group">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#173B35] via-[#21544b] to-[#0f2824] flex items-center justify-center text-white text-2xl font-bold shadow-xl shadow-[#173B35]/25 ring-4 ring-[#F4F5F2]">
              {DEMO_USER.initials}
            </div>
            <button
              onClick={() => {
                setEditForm({ name: userData.name, email: userData.email })
                setShowEditModal(true)
              }}
              className="absolute bottom-0 right-0 bg-[#E9A34A] text-[#173B35] p-2 rounded-full shadow-md hover:scale-105 transition-transform"
              title="Edit Profile"
              aria-label="Edit Profile Photo"
            >
              <Edit2 size={14} className="stroke-[2.5]" />
            </button>
          </div>

          {/* User Details */}
          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">{userData.name}</h1>
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60 w-fit mx-auto sm:mx-0">
                <CheckCircle2 size={12} className="text-emerald-600" />
                Verified
              </span>
            </div>

            <p className="text-gray-500 font-medium text-sm mb-1">{userData.phone}</p>
            <p className="text-gray-400 text-xs">{userData.email}</p>
          </div>

          {/* Quick Edit Action */}
          <button
            onClick={() => {
              setEditForm({ name: userData.name, email: userData.email })
              setShowEditModal(true)
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#173B35] bg-[#173B35]/5 hover:bg-[#173B35]/10 rounded-xl transition-colors"
          >
            <Edit2 size={13} />
            Edit Profile
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 mt-7 pt-6 border-t border-gray-100">
          <div className="bg-[#F4F5F2]/80 rounded-2xl p-3 text-center border border-gray-100/60 transition-all hover:bg-[#F4F5F2]">
            <div className="w-8 h-8 rounded-full bg-[#173B35]/10 text-[#173B35] flex items-center justify-center mx-auto mb-1.5">
              <Calendar size={15} />
            </div>
            <div className="text-lg font-bold text-gray-900">12</div>
            <div className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Bookings</div>
          </div>

          <div className="bg-[#F4F5F2]/80 rounded-2xl p-3 text-center border border-gray-100/60 transition-all hover:bg-[#F4F5F2]">
            <div className="w-8 h-8 rounded-full bg-[#E9A34A]/15 text-[#b87627] flex items-center justify-center mx-auto mb-1.5">
              <Star size={15} className="fill-[#E9A34A] text-[#E9A34A]" />
            </div>
            <div className="text-lg font-bold text-gray-900">4</div>
            <div className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Reviews</div>
          </div>

          <div className="bg-[#F4F5F2]/80 rounded-2xl p-3 text-center border border-gray-100/60 transition-all hover:bg-[#F4F5F2]">
            <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center mx-auto mb-1.5">
              <Clock size={15} />
            </div>
            <div className="text-sm sm:text-base font-bold text-gray-900 mt-0.5">Nov 2023</div>
            <div className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Member Since</div>
          </div>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="space-y-4">
        {/* Account Section */}
        <div className="bg-white rounded-3xl border border-gray-100/80 shadow-sm overflow-hidden">
          <div className="px-5 py-3 bg-gray-50/70 border-b border-gray-100/70 text-xs font-bold uppercase tracking-wider text-gray-500">
            Account
          </div>
          <div className="divide-y divide-gray-100">
            <button
              onClick={() => {
                setEditForm({ name: userData.name, email: userData.email })
                setShowEditModal(true)
              }}
              className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#F4F5F2]/50 transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
                  <User size={18} />
                </div>
                <div>
                  <span className="text-sm font-semibold text-gray-800 group-hover:text-[#173B35]">Edit Profile</span>
                  <p className="text-xs text-gray-400">Name, email, and personal info</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-gray-400 group-hover:text-[#173B35] group-hover:translate-x-0.5 transition-all" />
            </button>

            <button
              onClick={() => alert(`Your current phone number is ${userData.phone}. An OTP will be sent to verify changes.`)}
              className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#F4F5F2]/50 transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="text-sm font-semibold text-gray-800 group-hover:text-[#173B35]">Change Phone Number</span>
                  <p className="text-xs text-gray-400">Manage primary phone for booking OTPs</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-gray-400 group-hover:text-[#173B35] group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>
        </div>

        {/* Addresses Section */}
        <div className="bg-white rounded-3xl border border-gray-100/80 shadow-sm overflow-hidden">
          <div className="px-5 py-3 bg-gray-50/70 border-b border-gray-100/70 text-xs font-bold uppercase tracking-wider text-gray-500">
            Addresses
          </div>
          <Link
            href="/profile/addresses"
            className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#F4F5F2]/50 transition-colors group"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                <MapPin size={18} />
              </div>
              <div>
                <span className="text-sm font-semibold text-gray-800 group-hover:text-[#173B35]">Saved Addresses</span>
                <p className="text-xs text-gray-400">Home, Office and other saved locations</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#173B35]/10 text-[#173B35]">
                {DEMO_USER.savedAddresses.length} saved
              </span>
              <ChevronRight size={18} className="text-gray-400 group-hover:text-[#173B35] group-hover:translate-x-0.5 transition-all" />
            </div>
          </Link>
        </div>

        {/* Preferences Section */}
        <div className="bg-white rounded-3xl border border-gray-100/80 shadow-sm overflow-hidden">
          <div className="px-5 py-3 bg-gray-50/70 border-b border-gray-100/70 text-xs font-bold uppercase tracking-wider text-gray-500">
            Preferences
          </div>
          <div className="divide-y divide-gray-100">
            <Link
              href="/notifications"
              className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#F4F5F2]/50 transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
                  <Bell size={18} />
                </div>
                <div>
                  <span className="text-sm font-semibold text-gray-800 group-hover:text-[#173B35]">Notifications</span>
                  <p className="text-xs text-gray-400">Order updates, promo alerts & reminders</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-gray-400 group-hover:text-[#173B35] group-hover:translate-x-0.5 transition-all" />
            </Link>

            <button
              onClick={() => alert('Language is set to English (IN). Tamil (தமிழ்) support coming soon!')}
              className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#F4F5F2]/50 transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                  <Globe size={18} />
                </div>
                <div>
                  <span className="text-sm font-semibold text-gray-800 group-hover:text-[#173B35]">Language</span>
                  <p className="text-xs text-gray-400">App interface and communication</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
                  English (IN)
                </span>
                <ChevronRight size={18} className="text-gray-400 group-hover:text-[#173B35] group-hover:translate-x-0.5 transition-all" />
              </div>
            </button>
          </div>
        </div>

        {/* Support Section */}
        <div className="bg-white rounded-3xl border border-gray-100/80 shadow-sm overflow-hidden">
          <div className="px-5 py-3 bg-gray-50/70 border-b border-gray-100/70 text-xs font-bold uppercase tracking-wider text-gray-500">
            Support
          </div>
          <div className="divide-y divide-gray-100">
            <Link
              href="/support"
              className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#F4F5F2]/50 transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#173B35] flex items-center justify-center">
                  <HelpCircle size={18} />
                </div>
                <div>
                  <span className="text-sm font-semibold text-gray-800 group-hover:text-[#173B35]">Help & Support</span>
                  <p className="text-xs text-gray-400">FAQs, contact helpline and chat</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-gray-400 group-hover:text-[#173B35] group-hover:translate-x-0.5 transition-all" />
            </Link>

            <Link
              href="/support/complaints"
              className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#F4F5F2]/50 transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-700 flex items-center justify-center">
                  <AlertCircle size={18} />
                </div>
                <div>
                  <span className="text-sm font-semibold text-gray-800 group-hover:text-[#173B35]">Report a Problem</span>
                  <p className="text-xs text-gray-400">File and track service complaints</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-gray-400 group-hover:text-[#173B35] group-hover:translate-x-0.5 transition-all" />
            </Link>
          </div>
        </div>

        {/* Legal Section */}
        <div className="bg-white rounded-3xl border border-gray-100/80 shadow-sm overflow-hidden">
          <div className="px-5 py-3 bg-gray-50/70 border-b border-gray-100/70 text-xs font-bold uppercase tracking-wider text-gray-500">
            Legal & Terms
          </div>
          <div className="divide-y divide-gray-100">
            <a
              href="#privacy"
              onClick={(e) => {
                e.preventDefault()
                alert('Kaivora Privacy Policy: We keep your location and phone number strictly protected.')
              }}
              className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#F4F5F2]/50 transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center">
                  <ShieldCheck size={18} />
                </div>
                <span className="text-sm font-semibold text-gray-800 group-hover:text-[#173B35]">Privacy Policy</span>
              </div>
              <ChevronRight size={18} className="text-gray-400 group-hover:text-[#173B35] group-hover:translate-x-0.5 transition-all" />
            </a>

            <a
              href="#terms"
              onClick={(e) => {
                e.preventDefault()
                alert('Kaivora Terms of Service: Fair service pricing with guaranteed verified professionals.')
              }}
              className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-[#F4F5F2]/50 transition-colors group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center">
                  <FileText size={18} />
                </div>
                <span className="text-sm font-semibold text-gray-800 group-hover:text-[#173B35]">Terms of Service</span>
              </div>
              <ChevronRight size={18} className="text-gray-400 group-hover:text-[#173B35] group-hover:translate-x-0.5 transition-all" />
            </a>
          </div>
        </div>

        {/* Logout Button */}
        <div className="pt-2 pb-6">
          <button
            onClick={() => setShowLogoutConfirm(true)}
            className="w-full py-4 px-6 bg-red-50 hover:bg-red-100/80 text-red-600 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 border border-red-200/60 transition-all shadow-sm active:scale-[0.99]"
          >
            <LogOut size={18} />
            Logout from Kaivora
          </button>
          <p className="text-center text-xs text-gray-400 mt-3">
            Kaivora v1.0.4 • Coimbatore, TN
          </p>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-900">Edit Profile</h3>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                  Phone (Locked)
                </label>
                <input
                  type="text"
                  disabled
                  value={userData.phone}
                  className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-gray-50 text-gray-400 text-sm cursor-not-allowed"
                />
                <span className="text-[11px] text-gray-400 mt-1 block">
                  Use "Change Phone Number" in menu to verify a new phone number.
                </span>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 py-3 px-4 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 bg-[#173B35] hover:bg-[#205047] text-white rounded-xl text-sm font-semibold transition-colors shadow-md shadow-[#173B35]/20"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Logout Confirmation Dialog */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl border border-gray-100">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
              <LogOut size={22} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Log out of Kaivora?</h3>
            <p className="text-sm text-gray-500 mb-6">
              You will need to verify your phone number next time you sign in.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 py-2.5 px-4 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-semibold transition-colors shadow-md shadow-red-600/20"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

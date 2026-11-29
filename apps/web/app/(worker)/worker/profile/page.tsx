'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Camera,
  CheckCircle2,
  Edit3,
  Phone,
  Mail,
  Briefcase,
  MapPin,
  FileText,
  Building2,
  HelpCircle,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Award,
  Sparkles,
  X,
  Save,
} from 'lucide-react'
import { WORKERS } from '@/lib/mock-data'

export default function WorkerProfilePage() {
  const worker = WORKERS[0] // Rajan Kumar

  const [isOnline, setIsOnline] = useState(worker.isOnline)
  const [isEditing, setIsEditing] = useState(false)
  const [showSupportModal, setShowSupportModal] = useState(false)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

  // Profile editable form state
  const [name, setName] = useState(worker.name)
  const [phone, setPhone] = useState(worker.phone)
  const [experience, setExperience] = useState(worker.experience.toString())
  const [bio, setBio] = useState(worker.bio)

  const [skills, setSkills] = useState([
    { name: 'Fan Installation', verified: true },
    { name: 'Switch Board Repair', verified: true },
    { name: 'Light & Chandelier Fitting', verified: true },
    { name: 'Full Home Concealed Wiring', verified: true },
    { name: 'Inverter & UPS Setup', verified: false },
  ])

  const serviceAreas = worker.serviceAreas

  const documents = [
    { name: 'Aadhaar Card (UIDAI)', status: 'Verified', date: '15 Mar 2022', icon: ShieldCheck },
    { name: 'PAN Card (Income Tax Dept)', status: 'Verified', date: '15 Mar 2022', icon: FileText },
    { name: 'ITI Electrical Wireman License', status: 'Verified', date: '18 Mar 2022', icon: Award },
    { name: 'Police Clearance Certificate (Coimbatore City)', status: 'Verified', date: '20 Mar 2022', icon: ShieldCheck },
  ]

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    setIsEditing(false)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-gray-900 tracking-tight">
            Partner Profile
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Manage your credentials, service areas, and account settings
          </p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 shadow-sm transition"
        >
          <Edit3 size={13} className="text-[#173B35]" />
          <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
        </button>
      </div>

      {/* Main Profile Header Card */}
      <section className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
          {/* Avatar with Edit Photo button */}
          <div className="relative group">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#173B35] to-[#2d6b5e] text-white flex items-center justify-center font-black text-2xl shadow-md ring-4 ring-[#173B35]/10">
              RK
            </div>
            <button
              onClick={() => alert('Photo upload dialog: Choose a photo of yourself in professional attire')}
              aria-label="Edit Profile Photo"
              className="absolute bottom-0 right-0 p-1.5 rounded-full bg-[#E9A34A] text-white hover:bg-[#d6923c] shadow-md transition"
            >
              <Camera size={14} />
            </button>
          </div>

          <div className="flex-1 space-y-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <h2 className="text-lg font-black text-gray-900">{name}</h2>
              {/* Verification Status Badge */}
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold">
                <CheckCircle2 size={12} className="text-emerald-600" />
                Verified Partner ✓
              </span>
            </div>

            <p className="text-xs text-gray-500 flex items-center justify-center sm:justify-start gap-1">
              <Briefcase size={12} className="text-[#173B35]" />
              Electrician Specialist • {experience} Years Experience
            </p>

            <p className="text-xs text-gray-600 mt-1 leading-relaxed max-w-md">
              "{bio}"
            </p>
          </div>
        </div>

        {/* Online / Offline Quick Toggle */}
        <div className="pt-3 border-t border-gray-100 flex items-center justify-between bg-gray-50 p-3 rounded-2xl">
          <div className="flex items-center gap-2">
            <span
              className={`w-3 h-3 rounded-full ${
                isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-gray-400'
              }`}
            />
            <span className="text-xs font-bold text-gray-800">
              {isOnline ? 'Online (Accepting Bookings)' : 'Offline (Not visible to customers)'}
            </span>
          </div>

          <button
            onClick={() => setIsOnline(!isOnline)}
            className={`text-xs font-bold px-3 py-1.5 rounded-xl transition ${
              isOnline
                ? 'bg-[#173B35] text-white'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            {isOnline ? 'Go Offline' : 'Go Online'}
          </button>
        </div>
      </section>

      {/* Edit Profile Form (Inline / Modal) */}
      {isEditing && (
        <form
          onSubmit={handleSaveProfile}
          className="bg-white rounded-3xl p-5 border-2 border-[#173B35] shadow-lg space-y-4 animate-in fade-in duration-200"
        >
          <div className="flex items-center justify-between pb-2 border-b border-gray-100">
            <h3 className="font-bold text-sm text-gray-900">Edit Personal Information</h3>
            <span className="text-xs text-gray-400">All fields required</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="font-semibold text-gray-700 block mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-[#173B35]"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-[#173B35]"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">Years of Experience</label>
              <input
                type="number"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-[#173B35]"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700 block mb-1">City</label>
              <input
                type="text"
                disabled
                value="Coimbatore, Tamil Nadu"
                className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 text-gray-500 cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold text-gray-700 text-xs block mb-1">Bio / Profile Description</label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-none focus:border-[#173B35]"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#173B35] text-white text-xs font-bold hover:bg-[#122e2a] flex items-center gap-1.5"
            >
              <Save size={13} /> Save Changes
            </button>
          </div>
        </form>
      )}

      {/* Skills Section */}
      <section className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award size={18} className="text-[#173B35]" />
            <h3 className="text-sm font-bold text-gray-900">
              Verified Skills & Services
            </h3>
          </div>
          <span className="text-xs text-gray-500">{skills.length} skills listed</span>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {skills.map((skill, idx) => (
            <span
              key={idx}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold ${
                skill.verified
                  ? 'bg-[#173B35]/10 text-[#173B35] border border-[#173B35]/20'
                  : 'bg-gray-100 text-gray-600 border border-gray-200'
              }`}
            >
              {skill.name}
              {skill.verified ? (
                <CheckCircle2 size={13} className="text-emerald-600" />
              ) : (
                <span className="text-[10px] text-amber-600 font-bold">(Review)</span>
              )}
            </span>
          ))}
        </div>
      </section>

      {/* Service Areas */}
      <section className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-[#173B35]" />
            <h3 className="text-sm font-bold text-gray-900">
              Service Areas (Coimbatore)
            </h3>
          </div>
          <span className="text-xs text-emerald-700 font-semibold">Active Coverage</span>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {serviceAreas.map((area, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium bg-gray-50 border border-gray-200 text-gray-800"
            >
              <MapPin size={11} className="text-[#E9A34A]" />
              {area}
            </span>
          ))}
        </div>
      </section>

      {/* Documents Section */}
      <section className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-[#173B35]" />
            <h3 className="text-sm font-bold text-gray-900">
              Identity & Background Documents
            </h3>
          </div>
          <span className="text-xs text-emerald-700 font-bold">100% Compliant</span>
        </div>

        <div className="divide-y divide-gray-100 text-xs">
          {documents.map((doc, idx) => {
            const Icon = doc.icon
            return (
              <div key={idx} className="py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <Icon size={14} />
                  </div>
                  <div>
                    <span className="font-semibold text-gray-900 block">{doc.name}</span>
                    <span className="text-[10px] text-gray-400">Verified on {doc.date}</span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-bold text-[10px]">
                  <CheckCircle2 size={10} className="text-emerald-600" />
                  {doc.status}
                </span>
              </div>
            )
          })}
        </div>
      </section>

      {/* Bank Details Section */}
      <section className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 size={18} className="text-[#173B35]" />
            <h3 className="text-sm font-bold text-gray-900">
              Settlement Bank Account
            </h3>
          </div>
          <span className="text-xs text-emerald-700 font-bold">Auto-Payout Active</span>
        </div>

        <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-gray-500">Bank Name</span>
            <span className="font-bold text-gray-900">HDFC Bank Limited</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-500">Account Number</span>
            <span className="font-mono font-bold text-gray-900">•••• •••• •••• 4829</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-500">IFSC Code</span>
            <span className="font-mono text-gray-700">HDFC0001234 (RS Puram)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-500">Account Beneficiary</span>
            <span className="font-semibold text-gray-900">Rajan Kumar</span>
          </div>
        </div>
      </section>

      {/* Support & Logout Action Buttons */}
      <section className="grid grid-cols-2 gap-3 pt-2">
        <button
          onClick={() => setShowSupportModal(true)}
          className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-white border border-gray-200 text-gray-800 text-xs font-bold hover:bg-gray-50 transition shadow-sm"
        >
          <HelpCircle size={16} className="text-[#173B35]" />
          Kaivora Support
        </button>

        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold hover:bg-rose-100 transition shadow-sm"
        >
          <LogOut size={16} />
          Logout Partner
        </button>
      </section>

      {/* MODAL: SUPPORT */}
      {showSupportModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl text-center animate-in zoom-in-95 duration-150">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#173B35]/10 text-[#173B35] flex items-center justify-center">
              <Phone size={26} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-base">Partner Priority Desk</h3>
              <p className="text-xs text-gray-500 mt-1">
                24/7 Coimbatore support for Kaivora Service Partners
              </p>
              <div className="my-3 py-2 px-4 rounded-xl bg-gray-50 font-mono font-bold text-[#173B35] text-base">
                +91 98421 56789
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setShowSupportModal(false)}
                className="py-2.5 px-4 rounded-xl border border-gray-200 text-gray-700 text-xs font-semibold hover:bg-gray-50"
              >
                Close
              </button>
              <a
                href="tel:+919842156789"
                className="py-2.5 px-4 rounded-xl bg-[#173B35] text-white text-xs font-bold hover:bg-[#122e2a] flex items-center justify-center gap-1.5"
              >
                <Phone size={14} /> Call Desk
              </a>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: LOGOUT CONFIRMATION */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl text-center animate-in zoom-in-95 duration-150">
            <div className="w-14 h-14 mx-auto rounded-full bg-rose-100 text-rose-600 flex items-center justify-center">
              <LogOut size={26} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-base">Log Out from Portal?</h3>
              <p className="text-xs text-gray-500 mt-1">
                You will stop receiving new customer booking requests until you sign back in.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="py-2.5 px-4 rounded-xl border border-gray-200 text-gray-700 text-xs font-semibold hover:bg-gray-50"
              >
                Stay Logged In
              </button>
              <Link
                href="/worker/login"
                className="py-2.5 px-4 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 flex items-center justify-center"
              >
                Yes, Log Out
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

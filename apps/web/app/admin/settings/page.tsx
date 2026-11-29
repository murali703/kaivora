'use client'

import { useState } from 'react'
import {
  Settings, Sliders, Shield, Bell, MapPin, Percent,
  Save, Check, RefreshCw, KeyRound, Globe, Phone, Mail
} from 'lucide-react'

export default function AdminSettingsPage() {
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'general' | 'commission' | 'kyc' | 'notifications' | 'security'>('general')

  // Settings State
  const [settings, setSettings] = useState({
    platformName: 'KAIVORA Home Services',
    supportPhone: '+91 422 298 7654',
    supportEmail: 'support@kaivora.com',
    primaryCity: 'Coimbatore, Tamil Nadu',
    pincodesServed: '641001, 641002, 641004, 641009, 641011, 641012, 641014, 641018, 641035, 641044',
    platformCommission: 15,
    convenienceFee: 49,
    gstRate: 18,
    workerMinExperience: 2,
    mandatoryPoliceClearance: true,
    autoAssignRadiusKm: 8,
    smsNotifications: true,
    whatsappAlerts: true,
    emailReceipts: true,
    twoFactorAdmin: true,
    sessionTimeoutMinutes: 60,
  })

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    showToast('Platform settings successfully saved and deployed across Kaivora servers.')
  }

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-5xl mx-auto">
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
            Platform Settings
          </h1>
          <p className="text-stone-500 text-sm mt-0.5">
            Configure Coimbatore operations, fee structures, partner rules, and notifications
          </p>
        </div>

        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#173B35] text-white text-xs font-bold hover:bg-[#1f4c44] transition-all shadow-sm"
        >
          <Save size={15} className="text-[#E9A34A]" />
          <span>Save Changes</span>
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveTab('general')}
          className={`px-4 py-2 text-xs font-bold border-b-2 whitespace-nowrap transition-all ${
            activeTab === 'general'
              ? 'border-[#173B35] text-[#173B35]'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          General & Location
        </button>
        <button
          onClick={() => setActiveTab('commission')}
          className={`px-4 py-2 text-xs font-bold border-b-2 whitespace-nowrap transition-all ${
            activeTab === 'commission'
              ? 'border-[#173B35] text-[#173B35]'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          Commissions & Taxes
        </button>
        <button
          onClick={() => setActiveTab('kyc')}
          className={`px-4 py-2 text-xs font-bold border-b-2 whitespace-nowrap transition-all ${
            activeTab === 'kyc'
              ? 'border-[#173B35] text-[#173B35]'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          Worker Onboarding Rules
        </button>
        <button
          onClick={() => setActiveTab('notifications')}
          className={`px-4 py-2 text-xs font-bold border-b-2 whitespace-nowrap transition-all ${
            activeTab === 'notifications'
              ? 'border-[#173B35] text-[#173B35]'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          SMS & Communications
        </button>
        <button
          onClick={() => setActiveTab('security')}
          className={`px-4 py-2 text-xs font-bold border-b-2 whitespace-nowrap transition-all ${
            activeTab === 'security'
              ? 'border-[#173B35] text-[#173B35]'
              : 'border-transparent text-stone-500 hover:text-stone-800'
          }`}
        >
          Security & Access
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Tab 1: General & Location */}
        {activeTab === 'general' && (
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm space-y-5 text-xs">
            <h2 className="text-base font-bold text-[#173B35] flex items-center gap-2">
              <Globe size={18} className="text-[#E9A34A]" />
              <span>Operations & City Configuration</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-stone-700 font-semibold mb-1">Platform Brand Name</label>
                <input
                  type="text"
                  value={settings.platformName}
                  onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#173B35]"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">Primary Operating City</label>
                <input
                  type="text"
                  value={settings.primaryCity}
                  onChange={(e) => setSettings({ ...settings, primaryCity: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#173B35]"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">Support Phone (TN Hotline)</label>
                <input
                  type="text"
                  value={settings.supportPhone}
                  onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#173B35]"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">Customer Support Email</label>
                <input
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#173B35]"
                />
              </div>
            </div>

            <div>
              <label className="block text-stone-700 font-semibold mb-1">
                Active Coimbatore Pin Codes (Comma-separated)
              </label>
              <textarea
                value={settings.pincodesServed}
                onChange={(e) => setSettings({ ...settings, pincodesServed: e.target.value })}
                rows={3}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#173B35]"
              />
              <span className="text-[11px] text-stone-400 mt-1 block">
                Includes RS Puram, Race Course, Saibaba Colony, Peelamedu, Gandhipuram, Singanallur, Saravanampatti, Vadavalli.
              </span>
            </div>
          </div>
        )}

        {/* Tab 2: Commission & Taxes */}
        {activeTab === 'commission' && (
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm space-y-5 text-xs">
            <h2 className="text-base font-bold text-[#173B35] flex items-center gap-2">
              <Percent size={18} className="text-[#E9A34A]" />
              <span>Platform Take Rates & Tax Defaults</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <label className="block text-stone-700 font-bold mb-1">Platform Commission (%)</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={settings.platformCommission}
                    onChange={(e) =>
                      setSettings({ ...settings, platformCommission: Number(e.target.value) })
                    }
                    min="5"
                    max="30"
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 text-stone-900 font-bold text-sm bg-white"
                  />
                  <span className="text-stone-500 font-bold">%</span>
                </div>
                <span className="text-[11px] text-stone-400 mt-1 block">
                  Deducted from gross customer charge. Partner gets 85%.
                </span>
              </div>

              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <label className="block text-stone-700 font-bold mb-1">Customer Booking Fee (₹)</label>
                <div className="flex items-center gap-2">
                  <span className="text-stone-500 font-bold">₹</span>
                  <input
                    type="number"
                    value={settings.convenienceFee}
                    onChange={(e) =>
                      setSettings({ ...settings, convenienceFee: Number(e.target.value) })
                    }
                    min="0"
                    max="199"
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 text-stone-900 font-bold text-sm bg-white"
                  />
                </div>
                <span className="text-[11px] text-stone-400 mt-1 block">
                  Convenience & doorstep insurance guarantee fee.
                </span>
              </div>

              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
                <label className="block text-stone-700 font-bold mb-1">GST Rate (%)</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={settings.gstRate}
                    onChange={(e) => setSettings({ ...settings, gstRate: Number(e.target.value) })}
                    min="0"
                    max="28"
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 text-stone-900 font-bold text-sm bg-white"
                  />
                  <span className="text-stone-500 font-bold">%</span>
                </div>
                <span className="text-[11px] text-stone-400 mt-1 block">
                  Standard 18% GST invoice generation for services.
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Worker KYC Rules */}
        {activeTab === 'kyc' && (
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm space-y-5 text-xs">
            <h2 className="text-base font-bold text-[#173B35] flex items-center gap-2">
              <Shield size={18} className="text-[#E9A34A]" />
              <span>Service Partner Quality & Safety Gateways</span>
            </h2>

            <div className="space-y-4">
              <label className="flex items-start gap-3 p-3.5 rounded-xl border border-stone-200 cursor-pointer hover:bg-stone-50">
                <input
                  type="checkbox"
                  checked={settings.mandatoryPoliceClearance}
                  onChange={(e) =>
                    setSettings({ ...settings, mandatoryPoliceClearance: e.target.checked })
                  }
                  className="mt-0.5 rounded text-[#173B35]"
                />
                <div>
                  <strong className="text-stone-900 block font-bold">
                    Mandatory Police Clearance Certificate (PCC)
                  </strong>
                  <span className="text-stone-500 text-[11px]">
                    Workers cannot go online or receive bookings until Tamil Nadu police verification is confirmed.
                  </span>
                </div>
              </label>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    Minimum Trade Experience (Years)
                  </label>
                  <input
                    type="number"
                    value={settings.workerMinExperience}
                    onChange={(e) =>
                      setSettings({ ...settings, workerMinExperience: Number(e.target.value) })
                    }
                    min="1"
                    max="10"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-900"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    Auto-Dispatch Radius (Kilometers)
                  </label>
                  <input
                    type="number"
                    value={settings.autoAssignRadiusKm}
                    onChange={(e) =>
                      setSettings({ ...settings, autoAssignRadiusKm: Number(e.target.value) })
                    }
                    min="2"
                    max="25"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-900"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Notifications */}
        {activeTab === 'notifications' && (
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm space-y-5 text-xs">
            <h2 className="text-base font-bold text-[#173B35] flex items-center gap-2">
              <Bell size={18} className="text-[#E9A34A]" />
              <span>Customer & Partner Communications</span>
            </h2>

            <div className="space-y-3">
              <label className="flex items-center justify-between p-3.5 rounded-xl border border-stone-200 cursor-pointer">
                <div>
                  <strong className="text-stone-900 block font-bold">SMS Notifications (OTP & Status)</strong>
                  <span className="text-stone-500 text-[11px]">Send instant SMS for booking OTPs and partner arrival</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.smsNotifications}
                  onChange={(e) => setSettings({ ...settings, smsNotifications: e.target.checked })}
                  className="rounded text-[#173B35]"
                />
              </label>

              <label className="flex items-center justify-between p-3.5 rounded-xl border border-stone-200 cursor-pointer">
                <div>
                  <strong className="text-stone-900 block font-bold">WhatsApp Business Updates</strong>
                  <span className="text-stone-500 text-[11px]">Send live technician tracking link and invoices via WhatsApp</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.whatsappAlerts}
                  onChange={(e) => setSettings({ ...settings, whatsappAlerts: e.target.checked })}
                  className="rounded text-[#173B35]"
                />
              </label>

              <label className="flex items-center justify-between p-3.5 rounded-xl border border-stone-200 cursor-pointer">
                <div>
                  <strong className="text-stone-900 block font-bold">Automated Email Tax Receipts</strong>
                  <span className="text-stone-500 text-[11px]">Email PDF GST bills upon job completion</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.emailReceipts}
                  onChange={(e) => setSettings({ ...settings, emailReceipts: e.target.checked })}
                  className="rounded text-[#173B35]"
                />
              </label>
            </div>
          </div>
        )}

        {/* Tab 5: Security */}
        {activeTab === 'security' && (
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm space-y-5 text-xs">
            <h2 className="text-base font-bold text-[#173B35] flex items-center gap-2">
              <Shield size={18} className="text-[#E9A34A]" />
              <span>Admin Authentication & Session Policy</span>
            </h2>

            <div className="space-y-4">
              <label className="flex items-center justify-between p-3.5 rounded-xl border border-stone-200 cursor-pointer">
                <div>
                  <strong className="text-stone-900 block font-bold">Two-Factor Authentication (2FA)</strong>
                  <span className="text-stone-500 text-[11px]">Enforce OTP verification for all admin logins</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.twoFactorAdmin}
                  onChange={(e) => setSettings({ ...settings, twoFactorAdmin: e.target.checked })}
                  className="rounded text-[#173B35]"
                />
              </label>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">
                  Idle Session Timeout (Minutes)
                </label>
                <input
                  type="number"
                  value={settings.sessionTimeoutMinutes}
                  onChange={(e) =>
                    setSettings({ ...settings, sessionTimeoutMinutes: Number(e.target.value) })
                  }
                  min="15"
                  max="240"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-900"
                />
              </div>
            </div>
          </div>
        )}

        {/* Bottom Save Bar */}
        <div className="flex items-center justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => showToast('Changes reverted to current defaults.')}
            className="px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold"
          >
            Reset Defaults
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-[#173B35] text-white hover:bg-[#1f4c44] text-xs font-bold shadow-sm"
          >
            Save All Settings
          </button>
        </div>
      </form>
    </div>
  )
}

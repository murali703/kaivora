'use client'

import { useState } from 'react'
import {
  Bell, Send, Users, Smartphone, MessageSquare,
  Clock, CheckCircle2, AlertTriangle, Sparkles,
  Calendar, Check, Copy, ArrowRight, ShieldCheck, MapPin
} from 'lucide-react'
import { formatDate } from '@/lib/utils'

type AudienceType = 'All Users' | 'All Workers' | 'Active Workers Today' | 'Specific Area' | 'Custom Phone Numbers'
type ChannelType = 'In-App Push' | 'SMS' | 'Both'

interface NotificationHistoryItem {
  id: string
  title: string
  message: string
  channel: ChannelType
  audience: string
  sentDate: string
  deliveredCount: number
  openRate: number
  status: 'Delivered' | 'Scheduled' | 'Failed'
}

const TEMPLATES = [
  {
    title: 'Service Reminder',
    channel: 'Both' as ChannelType,
    audience: 'All Users' as AudienceType,
    text: 'Your {service_name} booking is confirmed for tomorrow at {time}. Please keep the entrance accessible for the technician.',
    badge: 'Transactional',
  },
  {
    title: 'Promo Announcement',
    channel: 'In-App Push' as ChannelType,
    audience: 'All Users' as AudienceType,
    text: 'Enjoy 20% off on all AC servicing & cleaning this weekend! Use promo code ACCOOL20 at checkout.',
    badge: 'Marketing',
  },
  {
    title: 'Worker Surge Demand Alert',
    channel: 'In-App Push' as ChannelType,
    audience: 'All Workers' as AudienceType,
    text: 'High booking demand detected in Peelamedu & RS Puram! Go online now to claim jobs with 1.25x instant surge incentive.',
    badge: 'Partner Alert',
  },
  {
    title: 'Coimbatore Weather Advisory',
    channel: 'Both' as ChannelType,
    audience: 'All Users' as AudienceType,
    text: 'Heavy rainfall alert issued across Coimbatore. Kaivora partner safety prioritized: free cancellation & rescheduling available in-app.',
    badge: 'Operations',
  },
]

const INITIAL_HISTORY: NotificationHistoryItem[] = [
  {
    id: 'NOTIF-101',
    title: 'Weekend AC Servicing Festival 20% Off',
    message: 'Enjoy 20% off on all AC servicing & cleaning this weekend with code ACCOOL20.',
    channel: 'In-App Push',
    audience: 'All Users (12,450)',
    sentDate: '2026-11-23 09:30 AM',
    deliveredCount: 12140,
    openRate: 34.2,
    status: 'Delivered',
  },
  {
    id: 'NOTIF-102',
    title: 'Urgent: High Plumbing Demand in Peelamedu',
    message: '8 unfilled plumbing requests waiting in Peelamedu! Log in for 1.25x surge.',
    channel: 'Both',
    audience: 'Active Workers (42)',
    sentDate: '2026-11-24 02:15 PM',
    deliveredCount: 42,
    openRate: 92.8,
    status: 'Delivered',
  },
  {
    id: 'NOTIF-103',
    title: 'Diwali Home Cleaning Early Bird Slots',
    message: 'Deep cleaning slots fill fast. Reserve your slot today with zero advance fee.',
    channel: 'In-App Push',
    audience: 'All Users (12,450)',
    sentDate: '2026-11-18 10:00 AM',
    deliveredCount: 12050,
    openRate: 28.5,
    status: 'Delivered',
  },
  {
    id: 'NOTIF-104',
    title: 'Kaivora Partner Safety Protocol Update',
    message: 'Mandatory uniform & ID card check active for all technicians during visits.',
    channel: 'SMS',
    audience: 'All Workers (84)',
    sentDate: '2026-11-15 04:00 PM',
    deliveredCount: 84,
    openRate: 88.0,
    status: 'Delivered',
  },
  {
    id: 'NOTIF-105',
    title: 'Flash Sale: Electrical Inspection ₹99 Only',
    message: 'Check your switchboard and earthing safety before monsoon season starts.',
    channel: 'In-App Push',
    audience: 'Specific Area (RS Puram)',
    sentDate: '2026-11-12 11:30 AM',
    deliveredCount: 1840,
    openRate: 41.6,
    status: 'Delivered',
  },
  {
    id: 'NOTIF-106',
    title: 'New Service Launched: Balcony Waterproofing',
    message: 'Protect your ceilings from winter rain seepage with certified Kaivora sealants.',
    channel: 'In-App Push',
    audience: 'All Users (12,450)',
    sentDate: '2026-11-08 09:00 AM',
    deliveredCount: 11980,
    openRate: 26.4,
    status: 'Delivered',
  },
  {
    id: 'NOTIF-107',
    title: 'Payout Disbursed for Week 45',
    message: 'Your weekly partner earnings have been credited to your linked UPI bank account.',
    channel: 'Both',
    audience: 'All Workers (84)',
    sentDate: '2026-11-07 08:30 PM',
    deliveredCount: 84,
    openRate: 98.8,
    status: 'Delivered',
  },
  {
    id: 'NOTIF-108',
    title: 'Rain Alert: Free Booking Reschedule Enabled',
    message: 'Torrential downpour in Saibaba Colony & Gandhipuram. Adjust your booking time without charges.',
    channel: 'Both',
    audience: 'Specific Area (Saibaba Colony)',
    sentDate: '2026-11-04 03:20 PM',
    deliveredCount: 920,
    openRate: 64.1,
    status: 'Delivered',
  },
]

export default function NotificationsPage() {
  const [history, setHistory] = useState<NotificationHistoryItem[]>(INITIAL_HISTORY)
  const [audience, setAudience] = useState<AudienceType>('All Users')
  const [specificArea, setSpecificArea] = useState('RS Puram')
  const [customPhone, setCustomPhone] = useState('')
  const [channel, setChannel] = useState<ChannelType>('In-App Push')
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const [actionUrl, setActionUrl] = useState('/services')
  const [isSending, setIsSending] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  const handleApplyTemplate = (tmpl: typeof TEMPLATES[0]) => {
    setTitle(tmpl.title)
    setMessage(tmpl.text)
    setChannel(tmpl.channel)
    setAudience(tmpl.audience)
    showToast(`Template "${tmpl.title}" loaded into form.`)
  }

  const handleSendNotification = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !message.trim()) {
      showToast('Please provide both notification title and message body.')
      return
    }

    setIsSending(true)
    setTimeout(() => {
      let audienceDesc = audience as string
      let recipientCount = 12450
      if (audience === 'All Workers') recipientCount = 84
      else if (audience === 'Active Workers Today') recipientCount = 42
      else if (audience === 'Specific Area') {
        audienceDesc = `Specific Area (${specificArea})`
        recipientCount = 1450
      } else if (audience === 'Custom Phone Numbers') {
        audienceDesc = 'Custom Direct Numbers'
        recipientCount = 1
      }

      const newRecord: NotificationHistoryItem = {
        id: `NOTIF-${Math.floor(109 + Math.random() * 200)}`,
        title,
        message,
        channel,
        audience: audienceDesc,
        sentDate: 'Just now',
        deliveredCount: recipientCount,
        openRate: 0,
        status: 'Delivered',
      }

      setHistory([newRecord, ...history])
      setIsSending(false)
      setTitle('')
      setMessage('')
      showToast(`Notification sent to ${recipientCount.toLocaleString()} recipients!`)
    }, 1000)
  }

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
            Push & SMS Notifications
          </h1>
          <p className="text-stone-500 text-sm mt-0.5">
            Broadcast promotional alerts, dispatch operational updates, and trigger worker surges
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200 shadow-sm">
          <CheckCircle2 size={16} className="text-emerald-600" />
          <span>FCM Gateway Connected</span>
        </div>
      </div>

      {/* Quick Templates Row */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
            <Sparkles size={14} className="text-[#E9A34A]" />
            <span>Quick Notification Templates</span>
          </h2>
          <span className="text-xs text-stone-400">Click to load into editor</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TEMPLATES.map((tmpl) => (
            <div
              key={tmpl.title}
              onClick={() => handleApplyTemplate(tmpl)}
              className="bg-white p-4 rounded-2xl border border-stone-200 shadow-sm hover:border-[#173B35] cursor-pointer transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-stone-100 text-stone-700">
                    {tmpl.badge}
                  </span>
                  <span className="text-[11px] font-semibold text-[#173B35] group-hover:underline">
                    Use
                  </span>
                </div>
                <h3 className="font-bold text-xs text-stone-900 mb-1">{tmpl.title}</h3>
                <p className="text-[11px] text-stone-500 line-clamp-3 leading-relaxed">
                  "{tmpl.text}"
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-stone-100 text-[10px] text-stone-400 flex items-center justify-between">
                <span>{tmpl.channel}</span>
                <span>{tmpl.audience}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Broadcast Composer Form */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
        <h2 className="text-lg font-bold text-[#173B35] mb-1">Send Broadcast Notification</h2>
        <p className="text-xs text-stone-500 mb-5">
          Select target user or worker segment and formulate real-time notification payload
        </p>

        <form onSubmit={handleSendNotification} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-stone-700 font-bold mb-1.5">
                Target Audience
              </label>
              <select
                value={audience}
                onChange={(e) => setAudience(e.target.value as AudienceType)}
                className="w-full p-2.5 rounded-xl border border-stone-200 text-stone-800 font-semibold focus:outline-none focus:ring-2 focus:ring-[#173B35]"
              >
                <option value="All Users">All Customers (12,450)</option>
                <option value="All Workers">All Verified Workers (84)</option>
                <option value="Active Workers Today">Active Workers Today (42)</option>
                <option value="Specific Area">Specific Area Geofence</option>
                <option value="Custom Phone Numbers">Custom Phone Numbers</option>
              </select>
            </div>

            {audience === 'Specific Area' && (
              <div>
                <label className="block text-stone-700 font-bold mb-1.5">
                  Select Area (Coimbatore)
                </label>
                <select
                  value={specificArea}
                  onChange={(e) => setSpecificArea(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-stone-200 text-stone-800 font-semibold focus:outline-none focus:ring-2 focus:ring-[#173B35]"
                >
                  <option value="RS Puram">RS Puram (1,840 users)</option>
                  <option value="Peelamedu">Peelamedu (1,520 users)</option>
                  <option value="Gandhipuram">Gandhipuram (1,310 users)</option>
                  <option value="Saibaba Colony">Saibaba Colony (980 users)</option>
                  <option value="Saravanampatti">Saravanampatti (1,240 users)</option>
                  <option value="Singanallur">Singanallur (850 users)</option>
                  <option value="Ganapathy">Ganapathy (780 users)</option>
                  <option value="Kovaipudur">Kovaipudur (620 users)</option>
                </select>
              </div>
            )}

            {audience === 'Custom Phone Numbers' && (
              <div>
                <label className="block text-stone-700 font-bold mb-1.5">
                  Phone Numbers (comma separated)
                </label>
                <input
                  type="text"
                  value={customPhone}
                  onChange={(e) => setCustomPhone(e.target.value)}
                  placeholder="+91 98421 11223, +91 94432 55667"
                  className="w-full p-2.5 rounded-xl border border-stone-200 text-stone-800 font-semibold focus:outline-none focus:ring-2 focus:ring-[#173B35]"
                />
              </div>
            )}

            <div>
              <label className="block text-stone-700 font-bold mb-1.5">
                Delivery Channel
              </label>
              <div className="flex items-center gap-2">
                {(['In-App Push', 'SMS', 'Both'] as ChannelType[]).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setChannel(ch)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                      channel === ch
                        ? 'bg-[#173B35] text-white border-[#173B35]'
                        : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-stone-700 font-bold mb-1.5">
                Notification Header / Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="e.g. 20% Off Weekend AC Maintenance"
                className="w-full p-2.5 rounded-xl border border-stone-200 text-stone-900 font-semibold focus:outline-none focus:ring-2 focus:ring-[#173B35]"
              />
            </div>

            <div>
              <label className="block text-stone-700 font-bold mb-1.5">
                Deep Link Action URL
              </label>
              <input
                type="text"
                value={actionUrl}
                onChange={(e) => setActionUrl(e.target.value)}
                placeholder="/services/ac-repair or /bookings"
                className="w-full p-2.5 rounded-xl border border-stone-200 text-stone-900 font-semibold focus:outline-none focus:ring-2 focus:ring-[#173B35]"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-stone-700 font-bold">
                Message Body
              </label>
              <span className="text-[11px] text-stone-400">
                {message.length}/240 characters
              </span>
            </div>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={240}
              required
              placeholder="Type message here. Keep concise for SMS compatibility..."
              className="w-full p-3 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#173B35]"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-[11px] text-stone-400">
              * Broadcasts will be dispatched via Google FCM and SMS Gateway.
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  showToast('Notification scheduled for tomorrow 09:00 AM.')
                }}
                className="px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold transition-colors flex items-center gap-1.5"
              >
                <Clock size={14} />
                <span>Schedule Later</span>
              </button>

              <button
                type="submit"
                disabled={isSending}
                className="px-6 py-2.5 rounded-xl bg-[#173B35] hover:bg-[#1f4c44] text-white font-bold transition-all shadow-sm flex items-center gap-2 disabled:opacity-70"
              >
                <Send size={14} className="text-[#E9A34A]" />
                <span>{isSending ? 'Dispatching...' : 'Send Broadcast Now'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Notification History Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-stone-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#173B35]">Notification History</h2>
            <p className="text-xs text-stone-500 mt-0.5">Performance analytics of previously sent app push and SMS campaigns</p>
          </div>
          <span className="text-xs font-mono text-stone-400">{history.length} Broadcasts</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50/80 border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500 font-bold">
                <th className="py-3.5 px-4">Campaign Title</th>
                <th className="py-3.5 px-4">Channel</th>
                <th className="py-3.5 px-4">Target Audience</th>
                <th className="py-3.5 px-4 text-right">Delivered</th>
                <th className="py-3.5 px-4 text-center">Open Rate</th>
                <th className="py-3.5 px-4">Sent Timestamp</th>
                <th className="py-3.5 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs">
              {history.map((item) => (
                <tr key={item.id} className="hover:bg-stone-50/70 transition-colors">
                  <td className="py-3.5 px-4 max-w-sm">
                    <div className="font-bold text-stone-900">{item.title}</div>
                    <div className="text-[11px] text-stone-500 truncate mt-0.5" title={item.message}>
                      {item.message}
                    </div>
                  </td>

                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        item.channel === 'Both'
                          ? 'bg-purple-50 text-purple-700'
                          : item.channel === 'In-App Push'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {item.channel}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 font-medium text-stone-700 whitespace-nowrap">
                    {item.audience}
                  </td>

                  <td className="py-3.5 px-4 text-right font-mono font-bold text-stone-800 whitespace-nowrap">
                    {item.deliveredCount.toLocaleString()}
                  </td>

                  <td className="py-3.5 px-4 text-center whitespace-nowrap">
                    <span className="font-extrabold text-[#173B35]">
                      {item.openRate > 0 ? `${item.openRate}%` : '—'}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-stone-500 whitespace-nowrap">
                    {item.sentDate}
                  </td>

                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

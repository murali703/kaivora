'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Bell,
  CheckCheck,
  Calendar,
  CreditCard,
  Sparkles,
  ArrowLeft,
  BellOff,
  Trash2,
  Clock
} from 'lucide-react'
import { NOTIFICATIONS } from '@/lib/mock-data'

type NotificationTab = 'all' | 'booking' | 'payment' | 'offer'

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(
    NOTIFICATIONS.map(n => ({
      ...n,
      type: n.type === 'promotion' ? 'offer' : n.type,
    }))
  )
  const [activeTab, setActiveTab] = useState<NotificationTab>('all')
  const [nowMs, setNowMs] = useState<number | null>(null)

  useEffect(() => {
    setNowMs(Date.now())
  }, [])

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })))
  }

  const handleToggleRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, isRead: !n.isRead } : n))
    )
  }

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === 'all') return true
    if (activeTab === 'offer') return n.type === 'offer' || n.type === 'promotion'
    return n.type === activeTab
  })

  const unreadCount = notifications.filter(n => !n.isRead).length

  const getRelativeTime = (dateStr: string) => {
    if (nowMs === null) return 'Recent'
    try {
      const past = new Date(dateStr).getTime()
      const diffInSecs = Math.floor((nowMs - past) / 1000)

      if (diffInSecs < 60) return 'Just now'
      if (diffInSecs < 3600) return `${Math.floor(diffInSecs / 60)}m ago`
      if (diffInSecs < 86400) return `${Math.floor(diffInSecs / 3600)}h ago`
      const days = Math.floor(diffInSecs / 86400)
      if (days === 1) return 'Yesterday'
      if (days < 7) return `${days}d ago`
      return new Date(dateStr).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })
    } catch {
      return dateStr
    }
  }

  const getIconForType = (type: string) => {
    switch (type) {
      case 'booking':
        return (
          <div className="w-10 h-10 rounded-2xl bg-[#173B35]/10 text-[#173B35] flex items-center justify-center flex-shrink-0">
            <Calendar size={18} />
          </div>
        )
      case 'payment':
        return (
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
            <CreditCard size={18} />
          </div>
        )
      case 'offer':
      case 'promotion':
        return (
          <div className="w-10 h-10 rounded-2xl bg-[#E9A34A]/15 text-[#b07020] flex items-center justify-center flex-shrink-0">
            <Sparkles size={18} />
          </div>
        )
      default:
        return (
          <div className="w-10 h-10 rounded-2xl bg-gray-100 text-gray-700 flex items-center justify-center flex-shrink-0">
            <Bell size={18} />
          </div>
        )
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <Link
            href="/profile"
            className="w-10 h-10 rounded-2xl bg-white border border-gray-200/80 flex items-center justify-center text-gray-600 hover:text-[#173B35] transition-all shadow-sm"
          >
            <ArrowLeft size={18} />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Notifications</h1>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#E9A34A] text-[#173B35]">
                  {unreadCount} new
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500">Real-time alerts, bookings, and exclusive offers</p>
          </div>
        </div>

        {notifications.length > 0 && (
          <button
            onClick={handleMarkAllRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-[#173B35] bg-white border border-gray-200 hover:bg-[#F4F5F2] disabled:opacity-40 disabled:pointer-events-none transition-all shadow-sm w-fit"
          >
            <CheckCheck size={14} className="text-[#173B35]" />
            Mark all read
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 p-1 bg-white rounded-2xl border border-gray-100 shadow-sm mb-6 overflow-x-auto">
        {[
          { key: 'all', label: 'All' },
          { key: 'booking', label: 'Bookings' },
          { key: 'payment', label: 'Payments' },
          { key: 'offer', label: 'Offers' },
        ].map(tab => {
          const count =
            tab.key === 'all'
              ? notifications.length
              : tab.key === 'offer'
              ? notifications.filter(n => n.type === 'offer' || n.type === 'promotion').length
              : notifications.filter(n => n.type === tab.key).length

          const isActive = activeTab === tab.key

          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as NotificationTab)}
              className={`flex-1 min-w-[75px] py-2 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                isActive
                  ? 'bg-[#173B35] text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Notification List or Empty State */}
      {filteredNotifications.length === 0 ? (
        <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#173B35]/5 text-[#173B35] flex items-center justify-center mx-auto mb-4">
            <BellOff size={28} />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">No notifications yet</h3>
          <p className="text-sm text-gray-500 max-w-sm mx-auto">
            {activeTab === 'all'
              ? "You're all caught up! Updates regarding your bookings and offers will appear here."
              : `No ${activeTab} notifications right now.`}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map(notification => {
            return (
              <div
                key={notification.id}
                onClick={() => handleToggleRead(notification.id)}
                className={`group cursor-pointer rounded-2xl p-4 sm:p-5 transition-all shadow-sm border bg-white relative overflow-hidden flex items-start gap-4 ${
                  !notification.isRead
                    ? 'border-l-4 border-l-[#E9A34A] border-gray-200/90 bg-amber-50/20 shadow-md'
                    : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                {/* Icon */}
                {getIconForType(notification.type)}

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      className={`text-sm tracking-tight ${
                        !notification.isRead
                          ? 'font-bold text-gray-900'
                          : 'font-medium text-gray-700'
                      }`}
                    >
                      {notification.title}
                    </h3>
                    <div className="flex items-center gap-1 text-[11px] text-gray-400 flex-shrink-0">
                      <Clock size={11} />
                      <span>{getRelativeTime(notification.createdAt)}</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    {notification.body}
                  </p>

                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-gray-400 group-hover:text-[#173B35] transition-colors">
                      {!notification.isRead ? 'Tap to mark as read' : 'Read'}
                    </span>

                    <button
                      onClick={(e) => handleDelete(notification.id, e)}
                      title="Delete notification"
                      className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 rounded-lg hover:bg-gray-100 transition-all"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

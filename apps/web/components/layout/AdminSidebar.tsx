'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Users, UserCheck, Briefcase, CreditCard,
  Settings, Star, MessageSquare, Bell, FileText, Tag,
  TrendingUp, Shield, ChevronLeft, ChevronRight, LogOut,
  ClipboardList, RefreshCw, AlertTriangle, Percent
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { group: 'Overview', items: [
    { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { label: 'Analytics', href: '/admin/analytics', icon: TrendingUp },
  ]},
  { group: 'People', items: [
    { label: 'Customers', href: '/admin/customers', icon: Users },
    { label: 'Workers', href: '/admin/workers', icon: UserCheck },
    { label: 'Verifications', href: '/admin/verifications', icon: Shield },
  ]},
  { group: 'Operations', items: [
    { label: 'Bookings', href: '/admin/bookings', icon: ClipboardList },
    { label: 'Services', href: '/admin/services', icon: Tag },
    { label: 'Complaints', href: '/admin/complaints', icon: AlertTriangle },
  ]},
  { group: 'Finance', items: [
    { label: 'Payments', href: '/admin/payments', icon: CreditCard },
    { label: 'Commission', href: '/admin/commission', icon: Percent },
    { label: 'Refunds', href: '/admin/refunds', icon: RefreshCw },
    { label: 'Reports', href: '/admin/reports', icon: FileText },
  ]},
  { group: 'Platform', items: [
    { label: 'Reviews', href: '/admin/reviews', icon: Star },
    { label: 'Notifications', href: '/admin/notifications', icon: Bell },
    { label: 'Settings', href: '/admin/settings', icon: Settings },
  ]},
]

export function AdminSidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <aside
      className={cn(
        'flex flex-col h-screen bg-[#173B35] text-white transition-all duration-300 relative',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 p-4 border-b border-white/10 h-16">
        <div className="w-8 h-8 rounded-lg bg-[#E9A34A] flex items-center justify-center flex-shrink-0">
          <span className="text-[#173B35] font-black text-sm">K</span>
        </div>
        {!collapsed && (
          <div>
            <div className="font-black text-white tracking-tight leading-none">KAIVORA</div>
            <div className="text-[10px] text-white/50 uppercase tracking-widest">Admin</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {navItems.map((group) => (
          <div key={group.group} className="mb-4">
            {!collapsed && (
              <p className="text-[10px] font-semibold uppercase tracking-widest text-white/40 px-2 mb-1">
                {group.group}
              </p>
            )}
            {group.items.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    'flex items-center gap-3 px-2 py-2 rounded-lg text-sm font-medium transition-all mb-0.5',
                    isActive
                      ? 'bg-[#E9A34A] text-[#173B35]'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  )}
                >
                  <item.icon size={18} className="flex-shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-2 border-t border-white/10">
        <button
          className="flex items-center gap-3 w-full px-2 py-2 rounded-lg text-sm text-white/70 hover:bg-white/10 hover:text-white transition-all"
        >
          <LogOut size={18} className="flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>

      {/* Collapse button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-[#173B35] border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-[#E9A34A] hover:text-[#173B35] transition-all"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  )
}

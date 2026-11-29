'use client'

import React, { Suspense } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, ClipboardList, Wallet, Star, User } from 'lucide-react'

function WorkerNav() {
  const pathname = usePathname()

  const navItems = [
    {
      label: 'Dashboard',
      href: '/worker/dashboard',
      icon: LayoutDashboard,
      match: (path: string) => path === '/worker/dashboard' || path === '/worker',
    },
    {
      label: 'Bookings',
      href: '/worker/bookings',
      icon: ClipboardList,
      badge: 2,
      match: (path: string) => path.startsWith('/worker/bookings'),
    },
    {
      label: 'Earnings',
      href: '/worker/earnings',
      icon: Wallet,
      match: (path: string) => path.startsWith('/worker/earnings'),
    },
    {
      label: 'Reviews',
      href: '/worker/reviews',
      icon: Star,
      match: (path: string) => path.startsWith('/worker/reviews'),
    },
    {
      label: 'Profile',
      href: '/worker/profile',
      icon: User,
      match: (path: string) => path.startsWith('/worker/profile'),
    },
  ]

  return (
    <nav
      aria-label="Worker navigation"
      className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200/80 shadow-[0_-4px_25px_rgba(0,0,0,0.06)] z-50 transition-all"
    >
      <div className="max-w-md md:max-w-xl mx-auto flex items-center justify-around px-3 py-2">
        {navItems.map((item) => {
          const isActive = item.match(pathname)
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'text-[#173B35] font-semibold'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <div className="relative">
                <div
                  className={`p-1 rounded-lg transition-transform duration-200 ${
                    isActive ? 'scale-110' : 'group-hover:scale-105'
                  }`}
                >
                  <Icon
                    size={22}
                    className={isActive ? 'stroke-[2.4] text-[#173B35]' : 'stroke-[1.8]'}
                  />
                </div>
                {item.badge ? (
                  <span className="absolute -top-1 -right-2 min-w-4 h-4 px-1 rounded-full bg-[#E9A34A] text-white text-[10px] font-bold flex items-center justify-center shadow-sm animate-pulse">
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span
                className={`text-[11px] tracking-tight mt-0.5 transition-all ${
                  isActive ? 'text-[#173B35] font-bold' : 'text-gray-500 font-medium'
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <span className="absolute -bottom-1 w-5 h-1 bg-[#173B35] rounded-full" />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export default function WorkerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F4F5F2] text-gray-900 flex flex-col font-sans selection:bg-[#E9A34A]/30">
      <main className="flex-1 pb-24 md:pb-20">
        <Suspense fallback={<div className="p-8 text-center text-xs text-gray-400">Loading...</div>}>
          {children}
        </Suspense>
      </main>

      {/* Worker Bottom Nav */}
      <Suspense fallback={<div className="h-16 fixed bottom-0 left-0 right-0 bg-white" />}>
        <WorkerNav />
      </Suspense>
    </div>
  )
}


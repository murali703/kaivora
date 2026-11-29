'use client'

import React from 'react'
import { AlertCircle, Inbox, RefreshCw } from 'lucide-react'

export function LoadingSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-4 animate-pulse" role="status" aria-label="Loading content">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-gray-200 flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-200 rounded w-2/3" />
            <div className="h-3 bg-gray-100 rounded w-1/2" />
          </div>
          <div className="w-16 h-8 bg-gray-100 rounded-xl" />
        </div>
      ))}
    </div>
  )
}

export function EmptyState({
  title = 'Nothing here yet',
  description = 'Check back later or adjust your filters.',
  actionLabel,
  onAction,
}: {
  title?: string
  description?: string
  actionLabel?: string
  onAction?: () => void
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center shadow-sm">
      <div className="w-14 h-14 rounded-2xl bg-[#173B35]/10 text-[#173B35] flex items-center justify-center mx-auto mb-3">
        <Inbox size={26} />
      </div>
      <h3 className="text-base font-bold text-gray-900">{title}</h3>
      <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-4 px-5 py-2.5 rounded-xl bg-[#173B35] text-white text-xs font-bold hover:bg-[#1f4c44] transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}

export function ErrorState({
  title = 'Something went wrong',
  message = 'Unable to load data right now. Please try again.',
  onRetry,
}: {
  title?: string
  message?: string
  onRetry?: () => void
}) {
  return (
    <div className="bg-red-50/70 rounded-2xl border border-red-200 p-6 text-center">
      <div className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-3">
        <AlertCircle size={24} />
      </div>
      <h3 className="text-sm font-bold text-red-900">{title}</h3>
      <p className="text-xs text-red-700 mt-1">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors"
        >
          <RefreshCw size={14} />
          <span>Retry</span>
        </button>
      )}
    </div>
  )
}

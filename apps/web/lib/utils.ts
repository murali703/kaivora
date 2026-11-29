import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateString))
}

export function formatTime(dateString: string): string {
  return new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(dateString))
}

export function formatDateTime(dateString: string): string {
  return `${formatDate(dateString)}, ${formatTime(dateString)}`
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    requested: '#6B7280',
    searching: '#F59E0B',
    accepted: '#3B82F6',
    worker_arriving: '#8B5CF6',
    in_progress: '#E9A34A',
    completed: '#2E7D52',
    paid: '#10B981',
    cancelled: '#D94040',
    expired: '#6B7280',
    disputed: '#EF4444',
    refunded: '#F59E0B',
    pending: '#F59E0B',
    approved: '#2E7D52',
    rejected: '#D94040',
    under_review: '#3B82F6',
  }
  return colors[status] || '#6B7280'
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    requested: 'Requested',
    searching: 'Finding Professional',
    accepted: 'Accepted',
    worker_arriving: 'On The Way',
    in_progress: 'In Progress',
    completed: 'Completed',
    paid: 'Paid',
    cancelled: 'Cancelled',
    expired: 'Expired',
    disputed: 'Disputed',
    refunded: 'Refunded',
    pending: 'Pending',
    approved: 'Approved',
    rejected: 'Rejected',
    under_review: 'Under Review',
  }
  return labels[status] || status
}

export function getStarArray(rating: number): ('full' | 'half' | 'empty')[] {
  const stars: ('full' | 'half' | 'empty')[] = []
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push('full')
    else if (rating >= i - 0.5) stars.push('half')
    else stars.push('empty')
  }
  return stars
}

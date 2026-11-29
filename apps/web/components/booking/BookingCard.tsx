import Link from 'next/link'
import { Clock, MapPin, ChevronRight } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { WorkerAvatar } from '@/components/ui/WorkerAvatar'
import { formatCurrency, formatDateTime, getStatusColor, getStatusLabel } from '@/lib/utils'

interface BookingCardProps {
  booking: {
    id: string
    bookingNumber: string
    status: string
    service: { name: string; category: { name: string; icon: string } }
    worker?: { name: string; initials?: string; avatar?: string | null } | null
    address: { area: string; city: string }
    estimatedPrice: number
    finalPrice?: number
    createdAt: string
    scheduledAt?: string
    bookingType: string
  }
}

export function BookingCard({ booking }: BookingCardProps) {
  const displayPrice = booking.finalPrice ?? booking.estimatedPrice
  const statusColor = getStatusColor(booking.status)
  const statusLabel = getStatusLabel(booking.status)

  const badgeVariant =
    booking.status === 'completed' || booking.status === 'paid'
      ? 'success'
      : booking.status === 'cancelled' || booking.status === 'expired'
      ? 'error'
      : booking.status === 'worker_arriving' || booking.status === 'in_progress'
      ? 'warning'
      : 'info'

  return (
    <Link href={`/bookings/${booking.id}`}>
      <div className="bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-md transition-all hover:border-[#173B35]/20 cursor-pointer">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-xs text-gray-400 mb-0.5">{booking.bookingNumber}</p>
            <h3 className="font-semibold text-gray-900">{booking.service.name}</h3>
            <p className="text-sm text-gray-500">{booking.service.category?.name}</p>
          </div>
          <div className="text-right">
            <p className="font-bold text-[#173B35]">{formatCurrency(displayPrice)}</p>
            <Badge variant={badgeVariant} className="mt-1">{statusLabel}</Badge>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {booking.scheduledAt ? formatDateTime(booking.scheduledAt) : formatDateTime(booking.createdAt)}
          </span>
          <span className="flex items-center gap-1">
            <MapPin size={12} />
            {booking.address.area}, {booking.address.city}
          </span>
        </div>

        {booking.worker && (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <WorkerAvatar name={booking.worker.name} avatar={booking.worker.avatar} initials={booking.worker.initials} size="sm" />
              <span className="text-sm text-gray-600">{booking.worker.name}</span>
            </div>
            <ChevronRight size={16} className="text-gray-400" />
          </div>
        )}
      </div>
    </Link>
  )
}

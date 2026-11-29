import Link from 'next/link'
import { MapPin, Briefcase, CheckCircle } from 'lucide-react'
import { StarRating } from '@/components/ui/StarRating'
import { WorkerAvatar } from '@/components/ui/WorkerAvatar'
import { Badge } from '@/components/ui/Badge'

interface WorkerCardProps {
  worker: {
    id: string
    name: string
    initials?: string
    avatar?: string | null
    experience: number
    rating: number
    totalReviews: number
    totalCompletedJobs: number
    isOnline: boolean
    distanceKm?: number
    skills: { categoryName: string }[]
    serviceAreas: string[]
  }
}

export function WorkerCard({ worker }: WorkerCardProps) {
  return (
    <Link href={`/workers/${worker.id}`}>
      <div className="bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-md transition-all hover:border-[#173B35]/20 cursor-pointer">
        <div className="flex items-start gap-3 mb-3">
          <WorkerAvatar
            name={worker.name}
            avatar={worker.avatar}
            initials={worker.initials}
            size="lg"
            isOnline={worker.isOnline}
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">{worker.name}</h3>
                <p className="text-sm text-gray-500">{worker.skills[0]?.categoryName}</p>
              </div>
              {worker.distanceKm && (
                <span className="text-xs text-[#173B35] font-medium bg-[#173B35]/10 px-2 py-0.5 rounded-full">
                  {worker.distanceKm} km
                </span>
              )}
            </div>
            <StarRating rating={worker.rating} size="sm" showValue count={worker.totalReviews} />
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <Briefcase size={12} />
            {worker.experience} yrs exp
          </span>
          <span className="flex items-center gap-1">
            <CheckCircle size={12} className="text-green-500" />
            {worker.totalCompletedJobs} jobs
          </span>
          {worker.serviceAreas[0] && (
            <span className="flex items-center gap-1">
              <MapPin size={12} />
              {worker.serviceAreas[0]}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-1 flex-wrap">
            {worker.skills.slice(0, 2).map((skill, i) => (
              <Badge key={i} variant="outline" className="text-xs">{skill.categoryName}</Badge>
            ))}
          </div>
          <span className={`text-xs font-medium ${worker.isOnline ? 'text-green-600' : 'text-gray-400'}`}>
            {worker.isOnline ? '● Available' : '○ Offline'}
          </span>
        </div>
      </div>
    </Link>
  )
}

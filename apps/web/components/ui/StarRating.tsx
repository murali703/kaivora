'use client'

import { Star } from 'lucide-react'
import { getStarArray } from '@/lib/utils'

interface StarRatingProps {
  rating: number
  size?: 'sm' | 'md' | 'lg'
  showValue?: boolean
  count?: number
}

export function StarRating({ rating, size = 'md', showValue = false, count }: StarRatingProps) {
  const stars = getStarArray(rating)
  const sizeMap = { sm: 12, md: 16, lg: 20 }
  const px = sizeMap[size]

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {stars.map((type, i) => (
          <Star
            key={i}
            size={px}
            className={type === 'empty' ? 'text-gray-300' : 'text-[#E9A34A]'}
            fill={type === 'full' ? '#E9A34A' : type === 'half' ? 'url(#half)' : 'none'}
          />
        ))}
      </div>
      {showValue && (
        <span className="text-sm font-semibold text-gray-700">{rating.toFixed(1)}</span>
      )}
      {count !== undefined && (
        <span className="text-sm text-gray-500">({count})</span>
      )}
    </div>
  )
}

import {
  Zap, Droplets, Wind, Hammer, PaintBucket, Tv, Sparkles, Gauge,
  Wrench, Home, type LucideIcon
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Zap,
  Droplets,
  Wind,
  Hammer,
  PaintBucket,
  Tv,
  Sparkles,
  Gauge,
  Wrench,
  Home,
}

interface ServiceIconProps {
  icon: string
  size?: number
  color?: string
  className?: string
}

export function ServiceIcon({ icon, size = 24, color, className }: ServiceIconProps) {
  const IconComponent = iconMap[icon] || Wrench
  return <IconComponent size={size} color={color} className={className} />
}

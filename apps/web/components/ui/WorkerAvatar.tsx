import { cn } from '@/lib/utils'

interface WorkerAvatarProps {
  name: string
  avatar?: string | null
  initials?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  isOnline?: boolean
  className?: string
}

export function WorkerAvatar({ name, avatar, initials, size = 'md', isOnline, className }: WorkerAvatarProps) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-base',
    xl: 'w-20 h-20 text-xl',
  }

  const displayInitials = initials || name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

  return (
    <div className={cn('relative inline-flex flex-shrink-0', className)}>
      {avatar ? (
        <img src={avatar} alt={name} className={cn('rounded-full object-cover', sizeClasses[size])} />
      ) : (
        <div
          className={cn(
            'rounded-full flex items-center justify-center font-bold bg-gradient-to-br from-[#173B35] to-[#2d6b5e] text-white',
            sizeClasses[size]
          )}
        >
          {displayInitials}
        </div>
      )}
      {isOnline !== undefined && (
        <span
          className={cn(
            'absolute bottom-0 right-0 block rounded-full ring-2 ring-white',
            size === 'sm' ? 'w-2 h-2' : size === 'md' ? 'w-2.5 h-2.5' : 'w-3 h-3',
            isOnline ? 'bg-green-400' : 'bg-gray-400'
          )}
        />
      )}
    </div>
  )
}

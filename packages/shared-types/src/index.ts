// ============================================================
// KAIVORA — Shared Types
// ============================================================

// --- Enums ---
export type UserRole = 'customer' | 'worker' | 'admin'

export type BookingStatus =
  | 'requested'
  | 'searching'
  | 'accepted'
  | 'worker_arriving'
  | 'in_progress'
  | 'completed'
  | 'paid'
  | 'cancelled'
  | 'expired'
  | 'disputed'
  | 'refunded'

export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'cash'

export type PaymentStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'refunded'

export type WorkerVerificationStatus = 'pending' | 'under_review' | 'approved' | 'rejected'

export type DocumentType =
  | 'aadhaar'
  | 'pan'
  | 'driving_license'
  | 'voter_id'
  | 'skill_certificate'
  | 'police_verification'

// --- Location ---
export interface Coordinates {
  latitude: number
  longitude: number
}

export interface Address {
  id: string
  label: string
  line1: string
  line2?: string
  landmark?: string
  area: string
  city: string
  state: string
  pincode: string
  coordinates: Coordinates
  isDefault: boolean
}

// --- User ---
export interface User {
  id: string
  phone: string
  email?: string
  name: string
  avatar?: string
  role: UserRole
  createdAt: string
  isActive: boolean
}

export interface CustomerProfile extends User {
  role: 'customer'
  savedAddresses: Address[]
  totalBookings: number
}

// --- Service ---
export interface ServiceCategory {
  id: string
  name: string
  slug: string
  description: string
  icon: string
  color: string
  isActive: boolean
  serviceCount: number
}

export interface Service {
  id: string
  categoryId: string
  category: ServiceCategory
  name: string
  description: string
  basePrice: number
  priceUnit: 'fixed' | 'per_hour' | 'quote'
  estimatedDuration: number // minutes
  isActive: boolean
}

// --- Worker ---
export interface WorkerProfile {
  id: string
  userId: string
  name: string
  phone: string
  avatar?: string
  bio?: string
  experience: number // years
  skills: WorkerSkill[]
  serviceAreas: string[] // area names
  rating: number
  totalReviews: number
  totalCompletedJobs: number
  verificationStatus: WorkerVerificationStatus
  isOnline: boolean
  currentLocation?: Coordinates
  distanceKm?: number
  joinedAt: string
}

export interface WorkerSkill {
  serviceId: string
  serviceName: string
  categoryName: string
  isVerified: boolean
}

// --- Booking ---
export interface Booking {
  id: string
  bookingNumber: string
  customerId: string
  customer: Partial<CustomerProfile>
  workerId?: string
  worker?: Partial<WorkerProfile>
  serviceId: string
  service: Service
  status: BookingStatus
  bookingType: 'instant' | 'scheduled'
  scheduledAt?: string
  address: Address
  problemDescription: string
  images: string[]
  estimatedPrice: number
  finalPrice?: number
  platformCommission?: number
  workerEarning?: number
  paymentMethod?: PaymentMethod
  paymentStatus?: PaymentStatus
  createdAt: string
  updatedAt: string
  completedAt?: string
}

// --- Review ---
export interface Review {
  id: string
  bookingId: string
  customerId: string
  customerName: string
  customerAvatar?: string
  workerId: string
  rating: number
  comment: string
  createdAt: string
}

// --- Notification ---
export interface Notification {
  id: string
  userId: string
  title: string
  body: string
  type: 'booking' | 'payment' | 'review' | 'system' | 'promotion'
  isRead: boolean
  data?: Record<string, string>
  createdAt: string
}

// --- Earnings ---
export interface EarningRecord {
  id: string
  workerId: string
  bookingId: string
  serviceAmount: number
  commissionPercent: number
  commissionAmount: number
  workerEarning: number
  paymentMethod: PaymentMethod
  paidAt: string
}

// --- API Response Wrapper ---
export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  errors?: Record<string, string[]>
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

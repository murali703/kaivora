import { z } from 'zod'

// --- Auth & Onboarding ---
export const phoneSchema = z
  .string()
  .trim()
  .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number')

export const otpSchema = z
  .string()
  .trim()
  .regex(/^\d{6}$/, 'Enter the 6-digit OTP')

export const loginSchema = z.object({
  phone: phoneSchema,
})

export const verifyOtpSchema = z.object({
  phone: phoneSchema,
  otp: otpSchema,
})

export const customerOnboardingSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(80),
  email: z.string().trim().email('Enter a valid email address').optional().or(z.literal('')),
  area: z.string().trim().min(2, 'Select your Coimbatore locality'),
})

// --- Address ---
export const addressSchema = z.object({
  label: z.string().trim().min(1, 'Label is required (e.g. Home, Office)').max(30),
  line1: z.string().trim().min(5, 'House / Flat / Street address is required').max(120),
  line2: z.string().trim().max(120).optional(),
  landmark: z.string().trim().max(80).optional(),
  area: z.string().trim().min(2, 'Locality is required'),
  city: z.string().trim().default('Coimbatore'),
  state: z.string().trim().default('Tamil Nadu'),
  pincode: z
    .string()
    .trim()
    .regex(/^641\d{3}$|^\d{6}$/, 'Enter a valid 6-digit pincode'),
  isDefault: z.boolean().default(false),
})

// --- Booking ---
export const bookingDescriptionSchema = z.object({
  serviceId: z.string().min(1, 'Please select a service'),
  bookingType: z.enum(['instant', 'scheduled']),
  scheduledAt: z.string().optional(),
  problemDescription: z
    .string()
    .trim()
    .min(10, 'Please describe the issue in at least 10 characters')
    .max(500, 'Description cannot exceed 500 characters'),
  addressId: z.string().min(1, 'Please select a service address'),
}).refine(
  (data) => data.bookingType === 'instant' || (data.scheduledAt && data.scheduledAt.length > 0),
  {
    message: 'Please select a date and time slot for scheduled booking',
    path: ['scheduledAt'],
  }
)

export const reviewSchema = z.object({
  rating: z.number().int().min(1, 'Select at least 1 star').max(5),
  comment: z.string().trim().min(5, 'Share a short review (at least 5 characters)').max(500),
})

export const complaintSchema = z.object({
  bookingId: z.string().min(1, 'Select the related booking'),
  category: z.enum(['quality', 'pricing', 'behavior', 'delay', 'damage', 'other']),
  subject: z.string().trim().min(5, 'Subject must be at least 5 characters').max(100),
  description: z.string().trim().min(15, 'Please explain the issue in detail').max(1000),
})

// --- Worker Registration ---
export const workerPersonalSchema = z.object({
  name: z.string().trim().min(2, 'Full name is required').max(80),
  phone: phoneSchema,
  email: z.string().trim().email('Valid email is required').optional().or(z.literal('')),
  city: z.string().trim().min(2, 'City is required'),
  aadhaarLast4: z
    .string()
    .trim()
    .regex(/^\d{4}$/, 'Enter last 4 digits of Aadhaar')
    .optional(),
})

export const workerProfessionalSchema = z.object({
  experience: z.number().int().min(0, 'Experience cannot be negative').max(50),
  bio: z.string().trim().min(20, 'Tell customers about your expertise (min 20 chars)').max(400),
  skills: z.array(z.string()).min(1, 'Select at least one service skill'),
  serviceAreas: z.array(z.string()).min(1, 'Select at least one Coimbatore service area'),
})

export const workerBankSchema = z.object({
  accountHolderName: z.string().trim().min(2, 'Account holder name is required'),
  accountNumber: z
    .string()
    .trim()
    .regex(/^\d{9,18}$/, 'Enter a valid bank account number (9-18 digits)'),
  ifscCode: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, 'Enter a valid 11-character IFSC code (e.g. SBIN0001234)'),
  upiId: z
    .string()
    .trim()
    .regex(/^[\w.-]+@[\w.-]+$/, 'Enter a valid UPI ID (e.g. name@okaxis)')
    .optional()
    .or(z.literal('')),
})

// --- Admin ---
export const adminServiceSchema = z.object({
  name: z.string().trim().min(3, 'Service name is required').max(80),
  categoryId: z.string().min(1, 'Category is required'),
  basePrice: z.number().min(49, 'Minimum price is ₹49').max(100000),
  priceUnit: z.enum(['fixed', 'per_hour', 'quote']),
  estimatedDuration: z.number().int().min(15, 'Minimum 15 mins').max(720),
})

export const commissionRateSchema = z.object({
  ratePercent: z.number().min(1, 'Minimum 1%').max(40, 'Maximum 40%'),
  reason: z.string().trim().min(5, 'Provide a reason for audit trail'),
})

export type LoginInput = z.infer<typeof loginSchema>
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>
export type CustomerOnboardingInput = z.infer<typeof customerOnboardingSchema>
export type AddressInput = z.infer<typeof addressSchema>
export type BookingDescriptionInput = z.infer<typeof bookingDescriptionSchema>
export type ReviewInput = z.infer<typeof reviewSchema>
export type ComplaintInput = z.infer<typeof complaintSchema>
export type WorkerPersonalInput = z.infer<typeof workerPersonalSchema>
export type WorkerProfessionalInput = z.infer<typeof workerProfessionalSchema>
export type WorkerBankInput = z.infer<typeof workerBankSchema>

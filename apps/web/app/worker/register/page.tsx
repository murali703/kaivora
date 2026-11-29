'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ChevronLeft,
  ChevronRight,
  UploadCloud,
  CheckCircle2,
  FileText,
  ShieldCheck,
  Building2,
  MapPin,
  Sparkles,
  ArrowRight,
  Lock,
} from 'lucide-react'
import { SERVICE_CATEGORIES, COIMBATORE_AREAS } from '@/lib/mock-data'

export default function WorkerRegisterPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)

  // Step 1: Personal Details
  const [personal, setPersonal] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: 'Coimbatore',
  })

  // Step 2: Professional Details
  const [professional, setProfessional] = useState({
    categoryId: 'cat-01',
    categoryName: 'Electrician',
    experienceYears: '5',
    bio: '',
  })

  // Step 3: Service Area (Multi-select)
  const [selectedAreas, setSelectedAreas] = useState<string[]>([
    'RS Puram',
    'Saibaba Colony',
    'Peelamedu',
  ])

  // Step 4: Document Upload state
  const [documents, setDocuments] = useState({
    aadhaarFront: true,
    aadhaarBack: true,
    panCard: true,
    skillCertificate: true,
  })

  // Step 5: Bank Details
  const [bank, setBank] = useState({
    accountNumber: '',
    confirmAccountNumber: '',
    ifscCode: 'HDFC0001234',
    accountHolderName: '',
  })

  // Step 6: Agreement
  const [agreedToTerms, setAgreedToTerms] = useState(true)

  const steps = [
    { number: 1, title: 'Personal' },
    { number: 2, title: 'Professional' },
    { number: 3, title: 'Service Areas' },
    { number: 4, title: 'Documents' },
    { number: 5, title: 'Bank Info' },
    { number: 6, title: 'Review & Submit' },
  ]

  const toggleArea = (area: string) => {
    if (selectedAreas.includes(area)) {
      if (selectedAreas.length > 1) {
        setSelectedAreas(selectedAreas.filter((a) => a !== area))
      }
    } else {
      setSelectedAreas([...selectedAreas, area])
    }
  }

  const handleNext = () => {
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    router.push('/worker/verification-status')
  }

  return (
    <div className="min-h-screen bg-[#F4F5F2] text-gray-900 py-8 px-4 font-sans selection:bg-[#E9A34A]/30">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Public Header with KAIVORA logo */}
        <header className="flex items-center justify-between pb-2 border-b border-gray-200">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#173B35] text-white flex items-center justify-center font-black text-lg shadow-sm">
              K
            </div>
            <div>
              <span className="text-base font-black tracking-wider text-[#173B35]">
                KAIVORA
              </span>
              <span className="text-[10px] font-bold block uppercase tracking-widest text-[#E9A34A]">
                PARTNER PORTAL
              </span>
            </div>
          </Link>

          <Link
            href="/worker/login"
            className="text-xs font-bold text-[#173B35] hover:underline bg-white px-3 py-1.5 rounded-xl border border-gray-200 shadow-sm"
          >
            Already a partner? Login
          </Link>
        </header>

        {/* Hero title */}
        <div className="text-center space-y-1">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#B46D08] bg-[#E9A34A]/10 px-3 py-1 rounded-full">
            Become a Kaivora Service Pro
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            Partner Registration
          </h1>
          <p className="text-xs text-gray-500 max-w-md mx-auto">
            Earn 90% direct payout on every job in Coimbatore. Verified professionals receive instant daily and scheduled bookings.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-gray-700">
            <span>
              Step {currentStep} of 6: {steps[currentStep - 1].title}
            </span>
            <span className="text-[#173B35]">
              {Math.round((currentStep / 6) * 100)}% Completed
            </span>
          </div>

          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              style={{ width: `${(currentStep / 6) * 100}%` }}
              className="h-full bg-gradient-to-r from-[#173B35] to-[#E9A34A] rounded-full transition-all duration-300"
            />
          </div>

          {/* Stepper indicators */}
          <div className="flex items-center justify-between pt-1">
            {steps.map((s) => (
              <div
                key={s.number}
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  s.number < currentStep
                    ? 'bg-[#173B35] text-white'
                    : s.number === currentStep
                    ? 'bg-[#E9A34A] text-white ring-2 ring-[#E9A34A]/30'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {s.number < currentStep ? '✓' : s.number}
              </div>
            ))}
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-md">
          {/* STEP 1: PERSONAL DETAILS */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="text-base font-extrabold text-gray-900">
                  Step 1: Personal Information
                </h2>
                <p className="text-xs text-gray-500">
                  Enter your official details as per your Government ID
                </p>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    Full Legal Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajan Kumar"
                    value={personal.fullName}
                    onChange={(e) =>
                      setPersonal({ ...personal, fullName: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#173B35] text-sm"
                  />
                </div>

                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    Mobile Phone (For OTP & Bookings) *
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3.5 rounded-l-xl border border-r-0 border-gray-200 bg-gray-50 text-gray-600 font-bold text-xs">
                      +91
                    </span>
                    <input
                      type="tel"
                      maxLength={10}
                      placeholder="9876543210"
                      value={personal.phone}
                      onChange={(e) =>
                        setPersonal({ ...personal, phone: e.target.value })
                      }
                      className="flex-1 px-4 py-2.5 rounded-r-xl border border-gray-200 focus:outline-none focus:border-[#173B35] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="rajan.partner@gmail.com"
                    value={personal.email}
                    onChange={(e) =>
                      setPersonal({ ...personal, email: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#173B35] text-sm"
                  />
                </div>

                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    Primary Operational City
                  </label>
                  <input
                    type="text"
                    disabled
                    value="Coimbatore, Tamil Nadu"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-gray-500 font-semibold"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: PROFESSIONAL DETAILS */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="text-base font-extrabold text-gray-900">
                  Step 2: Professional Details
                </h2>
                <p className="text-xs text-gray-500">
                  Select your primary trade and craftsmanship background
                </p>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    Primary Service Category *
                  </label>
                  <select
                    value={professional.categoryId}
                    onChange={(e) => {
                      const sel = SERVICE_CATEGORIES.find(
                        (c) => c.id === e.target.value
                      )
                      setProfessional({
                        ...professional,
                        categoryId: e.target.value,
                        categoryName: sel ? sel.name : 'Electrician',
                      })
                    }}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#173B35] text-sm bg-white"
                  >
                    {SERVICE_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name} ({cat.description})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    Years of Field Experience *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="40"
                    value={professional.experienceYears}
                    onChange={(e) =>
                      setProfessional({
                        ...professional,
                        experienceYears: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#173B35] text-sm"
                  />
                </div>

                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    Brief Bio / Expertise Summary *
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Specialized in domestic electrical troubleshooting, fan fittings, and MCB distributions..."
                    value={professional.bio}
                    onChange={(e) =>
                      setProfessional({
                        ...professional,
                        bio: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#173B35] text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: SERVICE AREA (COIMBATORE) */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-extrabold text-gray-900">
                    Step 3: Select Service Areas
                  </h2>
                  <span className="text-xs font-bold text-[#173B35] bg-[#173B35]/10 px-2.5 py-0.5 rounded-full">
                    {selectedAreas.length} Areas Selected
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  Choose the Coimbatore localities where you can attend service requests
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 max-h-72 overflow-y-auto">
                {COIMBATORE_AREAS.map((area) => {
                  const isSelected = selectedAreas.includes(area)
                  return (
                    <button
                      key={area}
                      type="button"
                      onClick={() => toggleArea(area)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                        isSelected
                          ? 'bg-[#173B35] text-white shadow-sm'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <MapPin
                        size={12}
                        className={isSelected ? 'text-[#E9A34A]' : 'text-gray-400'}
                      />
                      <span>{area}</span>
                      {isSelected && <span className="text-[10px]">✓</span>}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* STEP 4: DOCUMENT UPLOAD */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="text-base font-extrabold text-gray-900">
                  Step 4: Verification Documents
                </h2>
                <p className="text-xs text-gray-500">
                  Upload clear photos or PDFs for government identity and skill validation
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {/* Aadhaar Front */}
                <div className="border-2 border-dashed border-gray-200 hover:border-[#173B35] rounded-2xl p-4 text-center space-y-2 bg-gray-50/50 transition">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-white shadow-sm flex items-center justify-center text-[#173B35]">
                    <UploadCloud size={20} />
                  </div>
                  <div>
                    <span className="font-bold text-gray-900 block">
                      Aadhaar Card (Front)
                    </span>
                    <span className="text-[10px] text-gray-400">
                      JPG, PNG, PDF up to 5MB
                    </span>
                  </div>
                  <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    ✓ Document Attached
                  </span>
                </div>

                {/* Aadhaar Back */}
                <div className="border-2 border-dashed border-gray-200 hover:border-[#173B35] rounded-2xl p-4 text-center space-y-2 bg-gray-50/50 transition">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-white shadow-sm flex items-center justify-center text-[#173B35]">
                    <UploadCloud size={20} />
                  </div>
                  <div>
                    <span className="font-bold text-gray-900 block">
                      Aadhaar Card (Back)
                    </span>
                    <span className="text-[10px] text-gray-400">
                      Shows Coimbatore address
                    </span>
                  </div>
                  <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    ✓ Document Attached
                  </span>
                </div>

                {/* PAN Card */}
                <div className="border-2 border-dashed border-gray-200 hover:border-[#173B35] rounded-2xl p-4 text-center space-y-2 bg-gray-50/50 transition">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-white shadow-sm flex items-center justify-center text-[#173B35]">
                    <FileText size={20} />
                  </div>
                  <div>
                    <span className="font-bold text-gray-900 block">
                      PAN Card
                    </span>
                    <span className="text-[10px] text-gray-400">
                      For tax and payout TDS
                    </span>
                  </div>
                  <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    ✓ Document Attached
                  </span>
                </div>

                {/* Skill Certificate */}
                <div className="border-2 border-dashed border-gray-200 hover:border-[#173B35] rounded-2xl p-4 text-center space-y-2 bg-gray-50/50 transition">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-white shadow-sm flex items-center justify-center text-[#173B35]">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <span className="font-bold text-gray-900 block">
                      Skill / ITI Certificate
                    </span>
                    <span className="text-[10px] text-gray-400">
                      Trade diploma / experience letter
                    </span>
                  </div>
                  <span className="inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    ✓ Document Attached
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: BANK DETAILS */}
          {currentStep === 5 && (
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="text-base font-extrabold text-gray-900">
                  Step 5: Bank Payout Account
                </h2>
                <p className="text-xs text-gray-500">
                  Your 90% service earnings will be credited directly to this account
                </p>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    Account Holder Name (Must match Aadhaar) *
                  </label>
                  <input
                    type="text"
                    placeholder="Rajan Kumar"
                    value={bank.accountHolderName}
                    onChange={(e) =>
                      setBank({ ...bank, accountHolderName: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#173B35] text-sm"
                  />
                </div>

                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    Bank Account Number *
                  </label>
                  <input
                    type="password"
                    placeholder="•••• •••• 4829"
                    value={bank.accountNumber}
                    onChange={(e) =>
                      setBank({ ...bank, accountNumber: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#173B35] font-mono text-sm"
                  />
                </div>

                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    Confirm Account Number *
                  </label>
                  <input
                    type="text"
                    placeholder="Re-enter bank account number"
                    value={bank.confirmAccountNumber}
                    onChange={(e) =>
                      setBank({ ...bank, confirmAccountNumber: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#173B35] font-mono text-sm"
                  />
                </div>

                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    IFSC Code *
                  </label>
                  <input
                    type="text"
                    placeholder="HDFC0001234"
                    value={bank.ifscCode}
                    onChange={(e) =>
                      setBank({ ...bank, ifscCode: e.target.value.toUpperCase() })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#173B35] font-mono text-sm uppercase"
                  />
                  <span className="block text-[11px] text-emerald-700 mt-1">
                    ✓ Verified: HDFC Bank Limited (RS Puram Branch, Coimbatore)
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: REVIEW & SUBMIT */}
          {currentStep === 6 && (
            <div className="space-y-4">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="text-base font-extrabold text-gray-900">
                  Step 6: Review & Final Submission
                </h2>
                <p className="text-xs text-gray-500">
                  Check your details before submitting for background verification
                </p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-4 space-y-3 text-xs border border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Applicant Name</span>
                  <span className="font-bold text-gray-900">
                    {personal.fullName || 'Rajan Kumar'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Trade Category</span>
                  <span className="font-bold text-[#173B35]">
                    {professional.categoryName} ({professional.experienceYears} Years Exp)
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Service Localities</span>
                  <span className="font-medium text-gray-800 text-right">
                    {selectedAreas.slice(0, 3).join(', ')}
                    {selectedAreas.length > 3 ? ` +${selectedAreas.length - 3} more` : ''}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Documents Attached</span>
                  <span className="text-emerald-700 font-bold">4 Files Uploaded</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Bank Account</span>
                  <span className="font-mono text-gray-800">
                    {bank.ifscCode} (HDFC Bank)
                  </span>
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-2 text-xs text-amber-900">
                <Lock size={15} className="text-[#E9A34A] flex-shrink-0 mt-0.5" />
                <span>
                  Your data is protected under Kaivora Partner Security standards. Background verification typically takes 2–3 business days.
                </span>
              </div>

              <label className="flex items-start gap-2 text-xs text-gray-700 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-0.5 rounded text-[#173B35] focus:ring-[#173B35]"
                />
                <span>
                  I declare that all information submitted is true and I agree to the Kaivora Service Partner Terms and Code of Conduct.
                </span>
              </label>
            </div>
          )}

          {/* Navigation Buttons: Next & Back */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-100 mt-6">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 transition"
              >
                <ChevronLeft size={16} />
                Back
              </button>
            ) : (
              <div />
            )}

            {currentStep < 6 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#173B35] hover:bg-[#122e2a] text-white text-xs font-bold transition shadow-sm"
              >
                Next Step
                <ChevronRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!agreedToTerms}
                className="flex items-center gap-2 px-7 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-extrabold transition shadow-lg"
              >
                Submit Application
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

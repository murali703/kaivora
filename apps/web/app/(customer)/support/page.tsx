'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Phone,
  Mail,
  MessageCircle,
  HelpCircle,
  ChevronDown,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Clock,
  Sparkles,
  ArrowLeft
} from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
  category?: string
}

const FAQ_LIST: FAQItem[] = [
  {
    question: 'How do I book a service?',
    answer:
      'Booking on Kaivora is easy! Simply select your required service (e.g., Fan Repair or AC Service), choose either Instant Booking (technician arrives in 15-30 minutes) or Scheduled Booking for your preferred date & time slot, confirm your address, and our verified professional will arrive at your doorstep.',
  },
  {
    question: "What if the professional doesn't arrive?",
    answer:
      'We track every assigned professional in real time. If a professional is delayed beyond 15 minutes of the scheduled arrival window without prior notice, Kaivora will automatically dispatch another top-rated nearby technician or give you an immediate cancellation option with zero charges.',
  },
  {
    question: 'How is the price determined?',
    answer:
      'We believe in 100% price transparency. Common repair and maintenance tasks have standardized upfront fixed prices (e.g. ₹299 for Fan Installation). For customized or extensive projects (such as complete home rewiring), an initial inspection is performed and an exact quotation is presented before work starts.',
  },
  {
    question: 'Can I cancel a booking?',
    answer:
      'Yes, you can cancel free of charge at any moment before the professional starts travelling to your location. If you need to reschedule or cancel after arrival, nominal inspection charges may apply if service work was declined.',
  },
  {
    question: 'How do I get a refund?',
    answer:
      'If you paid via UPI or card and a booking was cancelled or refunded due to a service dispute, the refund is initiated immediately and credited back to your original payment method within 24-48 banking hours.',
  },
]

export default function SupportPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleAccordion = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index))
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/profile"
          className="w-10 h-10 rounded-2xl bg-white border border-gray-200/80 flex items-center justify-center text-gray-600 hover:text-[#173B35] transition-all shadow-sm"
        >
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Help & Support</h1>
          <p className="text-xs text-gray-500">We are here to help you 24/7 across Coimbatore</p>
        </div>
      </div>

      {/* Quick Action Cards (Call, Email, WhatsApp) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
        {/* Call Support */}
        <a
          href="tel:+919842156789"
          className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm hover:border-[#173B35]/30 hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-[#173B35] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <Phone size={20} />
            </div>
            <h3 className="font-bold text-sm text-gray-900 mb-0.5">Call Support</h3>
            <p className="text-xs text-gray-500 mb-2">Available 8 AM - 9 PM</p>
          </div>
          <span className="text-xs font-semibold text-[#173B35] group-hover:underline">
            +91 98421 56789
          </span>
        </a>

        {/* Email Us */}
        <a
          href="mailto:support@kaivora.in"
          className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm hover:border-[#173B35]/30 hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <Mail size={20} />
            </div>
            <h3 className="font-bold text-sm text-gray-900 mb-0.5">Email Us</h3>
            <p className="text-xs text-gray-500 mb-2">Replies within 2 hours</p>
          </div>
          <span className="text-xs font-semibold text-blue-700 group-hover:underline">
            support@kaivora.in
          </span>
        </a>

        {/* WhatsApp */}
        <a
          href="https://wa.me/919842156789?text=Hello%20Kaivora%20Support,%20I%20need%20help%20with%20a%20service."
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm hover:border-[#173B35]/30 hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <MessageCircle size={20} />
            </div>
            <h3 className="font-bold text-sm text-gray-900 mb-0.5">WhatsApp</h3>
            <p className="text-xs text-gray-500 mb-2">Quick chat assistance</p>
          </div>
          <span className="text-xs font-semibold text-emerald-700 group-hover:underline">
            Chat on WhatsApp
          </span>
        </a>
      </div>

      {/* File a Complaint Banner */}
      <div className="bg-gradient-to-r from-[#173B35] to-[#255f54] text-white rounded-3xl p-6 mb-8 shadow-lg shadow-[#173B35]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle size={18} className="text-[#E9A34A]" />
            <h3 className="font-bold text-base">Have an issue with a recent service?</h3>
          </div>
          <p className="text-xs text-white/80 max-w-md">
            Our resolution team reviews complaints within 30 minutes and guarantees Kaivora service protection.
          </p>
        </div>
        <Link
          href="/support/complaints"
          className="px-5 py-2.5 bg-[#E9A34A] hover:bg-[#d69038] text-[#173B35] font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5 flex-shrink-0"
        >
          <span>File a Complaint</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* FAQ Accordion Section */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-5">
          <HelpCircle size={18} className="text-[#173B35]" />
          <h2 className="text-base font-bold text-gray-900">Frequently Asked Questions</h2>
        </div>

        <div className="divide-y divide-gray-100">
          {FAQ_LIST.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={index} className="py-4 first:pt-0 last:pb-0">
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between text-left gap-4 py-1 group"
                >
                  <span
                    className={`text-sm font-semibold transition-colors ${
                      isOpen ? 'text-[#173B35]' : 'text-gray-800 group-hover:text-[#173B35]'
                    }`}
                  >
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all flex-shrink-0 ${
                      isOpen ? 'bg-[#173B35] text-white rotate-180' : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <ChevronDown size={15} />
                  </div>
                </button>

                {isOpen && (
                  <div className="mt-2.5 pr-8 animate-in fade-in duration-200">
                    <p className="text-xs text-gray-600 leading-relaxed font-normal">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

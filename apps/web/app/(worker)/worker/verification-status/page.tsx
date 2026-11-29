'use client'

import React from 'react'
import Link from 'next/link'
import {
  Clock,
  CheckCircle2,
  Phone,
  ShieldCheck,
  Calendar,
  ArrowRight,
  Info,
  Building2,
  FileCheck2,
  Loader2,
} from 'lucide-react'

export default function WorkerVerificationStatusPage() {
  const steps = [
    {
      title: 'Documents Received',
      desc: 'Aadhaar, PAN & Skill certifications safely uploaded',
      status: 'completed',
    },
    {
      title: 'Identity Verification',
      desc: 'UIDAI & Government database matching',
      status: 'in_progress',
    },
    {
      title: 'Background & Police Check',
      desc: 'Address verification for Coimbatore operations',
      status: 'pending',
    },
    {
      title: 'Skill & Trade Verification',
      desc: 'Review of experience and category credentials',
      status: 'pending',
    },
    {
      title: 'Final Partner Approval & Onboarding',
      desc: 'Activation of Kaivora Partner account & welcome kit',
      status: 'pending',
    },
  ]

  return (
    <div className="max-w-xl mx-auto px-4 py-8 space-y-6">
      {/* Top Banner with Animated Clock / Hourglass */}
      <div className="text-center space-y-3">
        <div className="relative inline-flex items-center justify-center">
          <div className="w-20 h-20 rounded-3xl bg-amber-100/70 border border-amber-200 flex items-center justify-center text-[#E9A34A] shadow-md animate-bounce duration-1000">
            <Clock size={40} className="text-[#B46D08]" />
          </div>
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#173B35] text-white text-xs flex items-center justify-center font-bold">
            ⏳
          </span>
        </div>

        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#B46D08] bg-[#E9A34A]/10 px-3 py-1 rounded-full">
            Application #KV-REG-2024-884
          </span>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight mt-2">
            Application Under Review
          </h1>
          <p className="text-xs text-gray-600 max-w-md mx-auto mt-1 leading-relaxed">
            Your application has been submitted and is currently being reviewed by our team. You will receive an SMS and WhatsApp notification once approved.
          </p>
        </div>
      </div>

      {/* Estimated Timeline Card */}
      <div className="bg-white rounded-3xl p-5 border border-amber-200/80 shadow-sm flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold">
            <Calendar size={20} />
          </div>
          <div>
            <span className="text-[11px] text-gray-400 block font-semibold">
              Estimated Timeline
            </span>
            <span className="text-sm font-black text-gray-900">
              2 – 3 Business Days
            </span>
          </div>
        </div>
        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          On Track
        </span>
      </div>

      {/* Status Checklist */}
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-md space-y-5">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
          Onboarding Verification Checklist
        </h2>

        <div className="space-y-4">
          {steps.map((step, idx) => (
            <div key={idx} className="flex items-start gap-3.5 relative">
              {/* Connector line */}
              {idx < steps.length - 1 && (
                <div
                  className={`absolute left-4 top-7 w-0.5 h-10 ${
                    step.status === 'completed' ? 'bg-emerald-500' : 'bg-gray-200'
                  }`}
                />
              )}

              {/* Icon badge */}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                  step.status === 'completed'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : step.status === 'in_progress'
                    ? 'bg-[#E9A34A] text-white shadow-sm ring-4 ring-[#E9A34A]/20'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {step.status === 'completed' ? (
                  <CheckCircle2 size={16} />
                ) : step.status === 'in_progress' ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <span className="text-xs font-bold">{idx + 1}</span>
                )}
              </div>

              {/* Text */}
              <div className="flex-1 pt-0.5">
                <div className="flex items-center justify-between">
                  <h3
                    className={`text-xs font-bold ${
                      step.status === 'completed'
                        ? 'text-gray-900'
                        : step.status === 'in_progress'
                        ? 'text-amber-900'
                        : 'text-gray-400'
                    }`}
                  >
                    {step.title}
                  </h3>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.2 rounded-full ${
                      step.status === 'completed'
                        ? 'text-emerald-700 bg-emerald-50'
                        : step.status === 'in_progress'
                        ? 'text-amber-800 bg-amber-50 animate-pulse'
                        : 'text-gray-400 bg-gray-50'
                    }`}
                  >
                    {step.status === 'completed'
                      ? 'Done ✓'
                      : step.status === 'in_progress'
                      ? 'In Progress...'
                      : 'Pending'}
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Support Call Box */}
      <div className="bg-[#173B35] text-white rounded-3xl p-5 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <span className="text-xs font-bold text-[#E9A34A] uppercase tracking-wider block">
            Have Questions About Your Verification?
          </span>
          <p className="text-xs text-white/80">
            Our Coimbatore partner executive team is available Mon–Sat (9 AM – 7 PM).
          </p>
        </div>
        <a
          href="tel:+919842156789"
          className="flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#173B35] font-extrabold text-xs hover:bg-gray-100 shadow transition"
        >
          <Phone size={14} className="text-emerald-600" />
          <span>Call +91 98421 56789</span>
        </a>
      </div>

      {/* Quick link to explore demo portal */}
      <div className="text-center pt-1">
        <Link
          href="/worker/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#173B35] hover:underline"
        >
          <span>Explore Demo Partner Dashboard</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  )
}

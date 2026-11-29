'use client'

import React, { useState, use } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  MapPin,
  Phone,
  MessageSquare,
  Navigation,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  AlertCircle,
  Camera,
  Info,
  IndianRupee,
  X,
  Send,
} from 'lucide-react'

export default function WorkerBookingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const unwrappedParams = use(params)
  const bookingId = unwrappedParams.id || 'bkg-01'

  // Dynamic booking state for demonstration
  const [status, setStatus] = useState<'accepted' | 'in_progress' | 'completed'>('in_progress')
  const [showCallModal, setShowCallModal] = useState(false)
  const [showChatModal, setShowChatModal] = useState(false)
  const [showCompleteModal, setShowCompleteModal] = useState(false)
  const [otpInput, setOtpInput] = useState('')
  const [chatMessages, setChatMessages] = useState([
    { sender: 'customer', text: 'Hi Rajan, the lift is working, 3rd floor flat 302.', time: '10:25 AM' },
    { sender: 'worker', text: 'Understood sir, I have parked downstairs and coming up.', time: '10:28 AM' },
  ])
  const [newChatText, setNewChatText] = useState('')

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newChatText.trim()) return
    setChatMessages((prev) => [
      ...prev,
      { sender: 'worker', text: newChatText.trim(), time: 'Just now' },
    ])
    setNewChatText('')
  }

  const handleStartJob = () => {
    setStatus('in_progress')
  }

  const handleCompleteJob = () => {
    setStatus('completed')
    setShowCompleteModal(false)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 space-y-5">
      {/* Back button & Title */}
      <div className="flex items-center justify-between">
        <Link
          href="/worker/bookings"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-700 hover:text-gray-900 bg-white px-3 py-1.5 rounded-xl border border-gray-200 shadow-sm transition"
        >
          <ArrowLeft size={14} />
          Back to Bookings
        </Link>
        <span className="text-xs font-mono font-bold text-gray-500">
          #KAI-2024-001234
        </span>
      </div>

      {/* Status Banner */}
      <div
        className={`rounded-2xl p-4 text-white shadow-sm transition-all duration-300 flex items-center justify-between ${
          status === 'in_progress'
            ? 'bg-gradient-to-r from-amber-600 to-[#E9A34A]'
            : status === 'accepted'
            ? 'bg-gradient-to-r from-[#173B35] to-[#245e55]'
            : 'bg-gradient-to-r from-emerald-700 to-emerald-600'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
            {status === 'in_progress' ? (
              <Clock size={20} className="animate-spin" />
            ) : status === 'accepted' ? (
              <ShieldCheck size={20} />
            ) : (
              <CheckCircle2 size={20} />
            )}
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/80">
              Booking Status
            </span>
            <h2 className="text-base font-extrabold capitalize">
              {status === 'in_progress'
                ? 'Job In Progress'
                : status === 'accepted'
                ? 'Booking Accepted'
                : 'Job Completed Successfully'}
            </h2>
            <p className="text-xs text-white/90">
              {status === 'in_progress'
                ? 'Timer active: 45 mins elapsed'
                : status === 'accepted'
                ? 'Navigate to customer location and start job'
                : 'Payment of ₹539 settled to your balance'}
            </p>
          </div>
        </div>

        {/* Status Pills */}
        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/20 uppercase tracking-wide">
          {status.replace('_', ' ')}
        </span>
      </div>

      {/* Customer Information (Privacy Protected: First Name + Initial) */}
      <section className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-3">
        <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            Customer Details
          </span>
          <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
            <ShieldCheck size={11} /> Verified Citizen
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#173B35] to-[#2d6b5e] text-white flex items-center justify-center font-black text-base shadow-sm">
              AP
            </div>
            <div>
              <h3 className="font-bold text-base text-gray-900">
                Arun P.
              </h3>
              <p className="text-xs text-gray-500 flex items-center gap-1">
                <MapPin size={12} className="text-[#173B35]" />
                RS Puram, Coimbatore
              </p>
            </div>
          </div>

          {/* Quick Communication Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowChatModal(true)}
              className="p-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 text-[#173B35] border border-gray-200 transition flex items-center gap-1 text-xs font-bold"
            >
              <MessageSquare size={16} />
              <span className="hidden sm:inline">Chat</span>
            </button>
            <button
              onClick={() => setShowCallModal(true)}
              className="p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition flex items-center gap-1 text-xs font-bold"
            >
              <Phone size={16} />
              <span className="hidden sm:inline">Call</span>
            </button>
          </div>
        </div>
      </section>

      {/* Service Details & Address */}
      <section className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-4">
        <div>
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
            Service Requested
          </span>
          <h3 className="font-extrabold text-base text-gray-900 mt-1">
            Ceiling Fan Installation & Capacitor Check
          </h3>
          <p className="text-xs text-gray-600 mt-1">
            <strong>Customer Note:</strong> "Living room fan is making loud humming noise and running slowly. Might need a new 2.5 mfd capacitor or bearing lubrication."
          </p>
        </div>

        {/* Address with 'Navigate' button */}
        <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200/80 space-y-3">
          <div className="flex items-start gap-2.5">
            <MapPin size={18} className="text-[#173B35] flex-shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-gray-900 block">
                Job Location (1.2 km away)
              </span>
              <p className="text-xs text-gray-600 mt-0.5">
                42, Nehru Street, Near Nilgiris Supermarket, RS Puram, Coimbatore - 641002
              </p>
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=RS+Puram+Coimbatore"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#173B35] text-white text-xs font-bold hover:bg-[#122e2a] transition shadow-sm"
          >
            <Navigation size={14} className="text-[#E9A34A]" />
            Navigate on Google Maps
          </a>
        </div>

        {/* Problem Photo Placeholder */}
        <div>
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">
            Photo of Problem (Attached by Customer)
          </span>
          <div className="relative rounded-2xl overflow-hidden border border-gray-200 bg-gray-100 aspect-video flex flex-col items-center justify-center text-gray-400 group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
            <div className="w-14 h-14 rounded-2xl bg-white/90 shadow-md flex items-center justify-center text-gray-700 z-20">
              <Camera size={26} className="text-[#173B35]" />
            </div>
            <span className="z-20 text-xs font-semibold text-gray-700 mt-2 bg-white/90 px-3 py-1 rounded-full shadow-sm">
              fan_inspection_photo.jpg (1.4 MB)
            </span>
            <span className="absolute bottom-3 left-4 z-20 text-xs text-white font-medium">
              Uploaded at 10:14 AM
            </span>
          </div>
        </div>
      </section>

      {/* Price Info Card */}
      <section className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-3">
        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
          Payment Breakdown
        </span>

        <div className="divide-y divide-gray-100 text-xs space-y-2">
          <div className="flex items-center justify-between pt-1">
            <span className="text-gray-600">Total Customer Bill</span>
            <span className="font-semibold text-gray-900">₹599.00</span>
          </div>
          <div className="flex items-center justify-between pt-2">
            <span className="text-gray-600">Kaivora Platform Fee (10%)</span>
            <span className="font-semibold text-rose-600">-₹60.00</span>
          </div>
          <div className="flex items-center justify-between pt-2 text-sm">
            <div className="flex items-center gap-1.5 font-bold text-gray-900">
              <span>Your Net Earning</span>
              <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                90% Share
              </span>
            </div>
            <span className="text-lg font-black text-emerald-700">₹539.00</span>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-2.5 text-[11px] text-gray-500 flex items-center gap-2">
          <Info size={14} className="text-[#173B35] flex-shrink-0" />
          <span>Payment is secured via online UPI Escrow and credited directly upon OTP job completion.</span>
        </div>
      </section>

      {/* Action Buttons based on status */}
      <section className="sticky bottom-20 pt-2 pb-1 z-30">
        {status === 'accepted' && (
          <button
            onClick={handleStartJob}
            className="w-full py-4 px-6 rounded-2xl bg-[#173B35] hover:bg-[#122e2a] text-white font-extrabold text-sm shadow-xl transition flex items-center justify-center gap-2"
          >
            <Clock size={18} className="text-[#E9A34A]" />
            Start Job (I Have Arrived)
          </button>
        )}

        {status === 'in_progress' && (
          <button
            onClick={() => setShowCompleteModal(true)}
            className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-xl transition flex items-center justify-center gap-2"
          >
            <CheckCircle2 size={18} />
            Complete Job (Collect OTP)
          </button>
        )}

        {status === 'completed' && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-2xl text-center text-xs font-semibold">
            🎉 This job has been successfully finished. Payout of ₹539 recorded in your wallet.
          </div>
        )}
      </section>

      {/* MODAL 1: CALL CUSTOMER */}
      {showCallModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <Phone size={28} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-base">Call Arun P.</h3>
              <p className="text-xs text-gray-500 mt-1">
                Masked partner call via Kaivora secure bridge
              </p>
              <div className="my-3 py-2 px-4 rounded-xl bg-gray-50 font-mono font-bold text-gray-800 text-base">
                +91 98421 •••••
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setShowCallModal(false)}
                className="py-2.5 px-4 rounded-xl border border-gray-200 text-gray-700 text-xs font-semibold hover:bg-gray-50"
              >
                Cancel
              </button>
              <a
                href="tel:+919842156789"
                className="py-2.5 px-4 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 flex items-center justify-center gap-1.5"
              >
                <Phone size={14} /> Call Now
              </a>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: CHAT CUSTOMER */}
      {showChatModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full h-[520px] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="p-4 bg-[#173B35] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs">
                  AP
                </div>
                <div>
                  <h4 className="font-bold text-sm">Arun P. (Customer)</h4>
                  <span className="text-[10px] text-emerald-300">Online</span>
                </div>
              </div>
              <button
                onClick={() => setShowChatModal(false)}
                className="text-white/80 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#F4F5F2]/50 text-xs">
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.sender === 'worker' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[75%] p-3 rounded-2xl ${
                      msg.sender === 'worker'
                        ? 'bg-[#173B35] text-white rounded-tr-none'
                        : 'bg-white text-gray-800 border border-gray-200 rounded-tl-none shadow-sm'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span
                      className={`text-[9px] block text-right mt-1 ${
                        msg.sender === 'worker' ? 'text-white/70' : 'text-gray-400'
                      }`}
                    >
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick replies */}
            <div className="p-2 bg-gray-50 border-t border-gray-100 flex gap-2 overflow-x-auto text-[11px]">
              {['I have reached the location', 'Need 10 more minutes', 'Please share the OTP'].map(
                (quick, qIdx) => (
                  <button
                    key={qIdx}
                    onClick={() => {
                      setChatMessages((prev) => [
                        ...prev,
                        { sender: 'worker', text: quick, time: 'Just now' },
                      ])
                    }}
                    className="whitespace-nowrap px-2.5 py-1 rounded-full bg-white border border-gray-200 text-gray-700 hover:bg-gray-100"
                  >
                    {quick}
                  </button>
                )
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-gray-200 flex gap-2">
              <input
                type="text"
                placeholder="Type your message..."
                value={newChatText}
                onChange={(e) => setNewChatText(e.target.value)}
                className="flex-1 px-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#173B35]"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-[#173B35] text-white hover:bg-[#122e2a]"
              >
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: COMPLETE JOB & OTP */}
      {showCompleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl animate-in zoom-in-95 duration-150">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 size={28} />
            </div>
            <div className="text-center">
              <h3 className="font-bold text-gray-900 text-base">Complete Job</h3>
              <p className="text-xs text-gray-500 mt-1">
                Ask customer Arun P. for the 4-digit completion OTP
              </p>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">
                4-Digit Completion OTP
              </label>
              <input
                type="text"
                maxLength={4}
                placeholder="e.g. 4829"
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                className="w-full text-center text-2xl font-mono tracking-widest py-3 border-2 border-gray-200 rounded-2xl focus:border-emerald-600 focus:outline-none"
              />
              <span className="block text-[11px] text-gray-400 text-center mt-1">
                Demo OTP: 4829
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => setShowCompleteModal(false)}
                className="py-2.5 px-4 rounded-xl border border-gray-200 text-gray-700 text-xs font-semibold hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleCompleteJob}
                className="py-2.5 px-4 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-sm"
              >
                Verify & Finish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

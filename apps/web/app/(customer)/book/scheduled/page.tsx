'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Calendar as CalendarIcon,
  Clock,
  ArrowLeft,
  ArrowRight,
  Sun,
  Sunset,
  Moon,
  CheckCircle2,
  ShieldCheck
} from 'lucide-react'

export default function ScheduledBookingPage() {
  const router = useRouter()

  // Generate next 7 days on client mount to avoid Next.js 16 prerender current-time error
  const [next7Days, setNext7Days] = useState<
    Array<{
      dateObj: Date
      dayName: string
      dayNumber: number
      monthName: string
      dateString: string
      isAvailable: boolean
    }>
  >([])
  const [selectedDate, setSelectedDate] = useState<string>('')
  const [selectedSlot, setSelectedSlot] = useState<string>('10:00 AM')

  useEffect(() => {
    const today = new Date()
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today)
      d.setDate(today.getDate() + i)
      return {
        dateObj: d,
        dayName: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNumber: d.getDate(),
        monthName: d.toLocaleDateString('en-US', { month: 'short' }),
        dateString: d.toISOString().split('T')[0],
        isAvailable: true,
      }
    })
    setNext7Days(days)
    setSelectedDate(days[0].dateString)
  }, [])

  const morningSlots = ['08:30 AM', '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM']
  const afternoonSlots = ['12:00 PM', '12:30 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:30 PM', '04:00 PM']
  const eveningSlots = ['05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM']

  const selectedDayInfo = next7Days.find(d => d.dateString === selectedDate)

  const handleContinue = () => {
    router.push(`/book/describe?date=${selectedDate}&slot=${encodeURIComponent(selectedSlot)}`)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header and Progress Indicator */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-2xl bg-white border border-gray-200/80 flex items-center justify-center text-gray-600 hover:text-[#173B35] transition-all shadow-sm"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="text-right">
            <span className="text-xs font-bold text-[#173B35] bg-[#173B35]/10 px-2.5 py-1 rounded-full">
              Step 2 of 5
            </span>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Schedule a Service</h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Choose your preferred date and convenient time slot
        </p>

        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-gray-200 rounded-full mt-4 overflow-hidden">
          <div
            className="h-full bg-[#173B35] rounded-full transition-all duration-300"
            style={{ width: '40%' }}
          />
        </div>
      </div>

      {/* Date Selector (7 Days Grid) */}
      <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-sm mb-6">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2">
            <CalendarIcon size={16} className="text-[#173B35]" />
            <h2 className="text-sm font-bold text-gray-900">Select Date</h2>
          </div>
          <span className="text-xs text-gray-500 font-medium">Next 7 Days</span>
        </div>

        <div className="grid grid-cols-7 gap-2 overflow-x-auto pb-1">
          {next7Days.map(item => {
            const isSelected = selectedDate === item.dateString
            return (
              <button
                key={item.dateString}
                onClick={() => setSelectedDate(item.dateString)}
                className={`flex flex-col items-center justify-center py-3 px-1 rounded-2xl text-center transition-all ${
                  isSelected
                    ? 'bg-[#173B35] text-white shadow-md shadow-[#173B35]/25 ring-2 ring-[#173B35]/20 scale-102'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-100'
                }`}
              >
                <span
                  className={`text-[10px] uppercase font-bold tracking-wider mb-1 ${
                    isSelected ? 'text-[#E9A34A]' : 'text-gray-500'
                  }`}
                >
                  {item.dayName}
                </span>
                <span className="text-base font-extrabold leading-none mb-1">
                  {item.dayNumber}
                </span>
                <span className={`text-[10px] font-medium ${isSelected ? 'text-white/80' : 'text-gray-400'}`}>
                  {item.monthName}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Time Slots Grid */}
      <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-6 shadow-sm mb-6 space-y-6">
        {/* Morning Slots */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Sun size={16} className="text-amber-500" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
              Morning (8:00 AM - 12:00 PM)
            </h3>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {morningSlots.map(slot => {
              const isSelected = selectedSlot === slot
              return (
                <button
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-all border ${
                    isSelected
                      ? 'bg-[#173B35] text-white border-[#173B35] shadow-sm shadow-[#173B35]/20'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-[#173B35]/30 hover:bg-[#F4F5F2]'
                  }`}
                >
                  {slot}
                </button>
              )
            })}
          </div>
        </div>

        {/* Afternoon Slots */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Sunset size={16} className="text-[#E9A34A]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
              Afternoon (12:00 PM - 5:00 PM)
            </h3>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {afternoonSlots.map(slot => {
              const isSelected = selectedSlot === slot
              return (
                <button
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-all border ${
                    isSelected
                      ? 'bg-[#173B35] text-white border-[#173B35] shadow-sm shadow-[#173B35]/20'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-[#173B35]/30 hover:bg-[#F4F5F2]'
                  }`}
                >
                  {slot}
                </button>
              )
            })}
          </div>
        </div>

        {/* Evening Slots */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Moon size={16} className="text-indigo-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
              Evening (5:00 PM - 8:00 PM)
            </h3>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {eveningSlots.map(slot => {
              const isSelected = selectedSlot === slot
              return (
                <button
                  key={slot}
                  onClick={() => setSelectedSlot(slot)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-all border ${
                    isSelected
                      ? 'bg-[#173B35] text-white border-[#173B35] shadow-sm shadow-[#173B35]/20'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-[#173B35]/30 hover:bg-[#F4F5F2]'
                  }`}
                >
                  {slot}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Booking Slot Selection Summary */}
      <div className="bg-[#173B35]/5 border border-[#173B35]/15 rounded-3xl p-5 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-[#173B35] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
            <Clock size={18} />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
              Selected Appointment
            </span>
            <p className="text-sm font-bold text-gray-900">
              {selectedDayInfo?.dayName}, {selectedDayInfo?.dayNumber} {selectedDayInfo?.monthName} at{' '}
              <span className="text-[#173B35]">{selectedSlot}</span>
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-xs text-emerald-700 font-semibold">
          <ShieldCheck size={14} />
          Free cancellation
        </div>
      </div>

      {/* Continue Button */}
      <div>
        <button
          onClick={handleContinue}
          className="w-full py-4 bg-[#173B35] hover:bg-[#205249] text-white font-bold text-sm rounded-2xl shadow-lg shadow-[#173B35]/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99]"
        >
          <span>Continue</span>
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  )
}

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Camera, Plus, Info, ArrowRight, Image as ImageIcon } from 'lucide-react'

export default function BookDescribePage() {
  const router = useRouter()
  const [description, setDescription] = useState(
    'Ceiling fan in bedroom is making a loud buzzing sound and spinning very slowly even at max speed. Need capacitor or regulator check.'
  )
  const [photos, setPhotos] = useState<string[]>([])

  const suggestions = [
    'Fan making humming noise',
    'Spinning very slow',
    'Regulator not working',
    'Needs complete replacement',
  ]

  const handleAddPhoto = () => {
    if (photos.length < 3) {
      setPhotos([...photos, `photo-${photos.length + 1}.jpg`])
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header & Back Button */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-gray-700 hover:text-[#173B35] text-xs font-semibold shadow-sm transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>

        <span className="text-xs font-bold text-gray-400">Step 2 of 5</span>
      </div>

      {/* Progress Bar (2/5) */}
      <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
        <div className="bg-[#173B35] h-full w-2/5 rounded-full transition-all duration-300" />
      </div>

      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B35] tracking-tight">
          Describe the Problem
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Provide as much detail as possible so the technician can bring appropriate spare parts.
        </p>
      </div>

      {/* Quick suggestions chips */}
      <div className="space-y-1.5">
        <span className="text-xs font-bold text-gray-500">Quick suggestions:</span>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => setDescription((prev) => (prev ? `${prev} ${suggestion}.` : `${suggestion}.`))}
              className="px-3 py-1 bg-white border border-gray-200 hover:border-[#173B35] hover:bg-[#173B35]/5 rounded-xl text-xs font-medium text-gray-700 transition-colors"
            >
              + {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Large Textarea */}
      <div className="space-y-2">
        <div className="relative bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden focus-within:ring-2 focus-within:ring-[#173B35] focus-within:border-transparent">
          <textarea
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Tell us what needs to be fixed... (e.g., Brand, issue duration, symptoms)"
            className="w-full p-4 sm:p-5 text-sm text-gray-900 focus:outline-none resize-none placeholder:text-gray-400"
          />
          <div className="px-5 py-2.5 bg-gray-50 border-t border-gray-100 flex justify-between items-center text-xs text-gray-400">
            <span>Minimum 10 characters recommended</span>
            <span>{description.length} characters</span>
          </div>
        </div>
      </div>

      {/* Photo Upload Section */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-900">Add Photos (Optional)</h3>
            <p className="text-xs text-gray-500">Upload photos of the affected device or area (max 3)</p>
          </div>
          <span className="text-xs font-bold text-[#173B35]">{photos.length}/3 Added</span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2].map((idx) => {
            const hasPhoto = photos[idx]
            return (
              <div
                key={idx}
                onClick={handleAddPhoto}
                className={`h-28 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-2 text-center cursor-pointer transition-all ${
                  hasPhoto
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                    : 'border-gray-300 bg-white hover:border-[#173B35] hover:bg-gray-50 text-gray-500'
                }`}
              >
                {hasPhoto ? (
                  <div className="flex flex-col items-center space-y-1">
                    <ImageIcon size={22} className="text-emerald-600" />
                    <span className="text-[11px] font-bold line-clamp-1">{hasPhoto}</span>
                    <span className="text-[9px] text-emerald-600">Click to change</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center space-y-1">
                    <Plus size={22} className="text-gray-400" />
                    <span className="text-xs font-bold text-gray-700">Add Photo</span>
                    <span className="text-[10px] text-gray-400">JPG or PNG</span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Helpful Note */}
      <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
        <Info size={18} className="text-amber-800 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-amber-900 leading-relaxed">
          <strong>Note:</strong> More details and photos help professionals prepare better with the right diagnostic tools and genuine spares before arriving.
        </p>
      </div>

      {/* Continue CTA */}
      <div className="pt-2">
        <Link
          href="/book/estimate"
          className="w-full py-4 rounded-2xl bg-[#E9A34A] text-[#173B35] text-sm font-black hover:bg-[#fab563] transition-all shadow-lg flex items-center justify-center gap-2"
        >
          <span>Continue to Price Estimate</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  )
}

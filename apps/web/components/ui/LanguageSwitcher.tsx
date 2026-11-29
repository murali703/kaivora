'use client'

import React from 'react'
import { Globe } from 'lucide-react'
import { LOCALE_LABELS, type SupportedLocale } from '@kaivora/i18n'

export function LanguageSwitcher({
  locale,
  onChange,
}: {
  locale: SupportedLocale
  onChange: (next: SupportedLocale) => void
}) {
  const locales: SupportedLocale[] = ['en', 'ta', 'hi']

  return (
    <div className="inline-flex items-center gap-1 bg-white border border-gray-200 rounded-xl p-1 shadow-xs">
      <Globe size={14} className="text-[#173B35] ml-1.5 mr-0.5" />
      {locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => onChange(loc)}
          className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
            locale === loc
              ? 'bg-[#173B35] text-white'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          {LOCALE_LABELS[loc]}
        </button>
      ))}
    </div>
  )
}

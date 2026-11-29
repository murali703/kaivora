'use client'

import { Suspense, use, useMemo } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Star, Clock, ShieldCheck, CheckCircle2, ChevronRight, Zap } from 'lucide-react'
import { SERVICE_CATEGORIES, SERVICES, WORKERS } from '@/lib/mock-data'
import { ServiceIcon } from '@/components/ui/ServiceIcon'
import { WorkerCard } from '@/components/worker/WorkerCard'
import { formatCurrency } from '@/lib/utils'
import { LoadingSkeleton } from '@/components/ui/StateFeedback'

export default function ServiceDetailPage() {
  return (
    <Suspense fallback={<div className="p-6 max-w-4xl mx-auto"><LoadingSkeleton rows={4} /></div>}>
      <ServiceDetailPageContent />
    </Suspense>
  )
}

function ServiceDetailPageContent({
  params,
}: {
  params?: Promise<{ slug: string }>
}) {
  const routeParams = useParams()
  const router = useRouter()
  const slug = (routeParams?.slug as string) || 'electrician'

  const category = useMemo(() => {
    return (
      SERVICE_CATEGORIES.find((c) => c.slug === slug) ||
      SERVICE_CATEGORIES[0]
    )
  }, [slug])

  const categoryServices = useMemo(() => {
    const list = SERVICES.filter((s) => s.categoryId === category.id)
    if (list.length > 0) return list
    // Fallback if specific category has no direct entries
    return [
      { id: `${category.id}-01`, categoryId: category.id, name: `${category.name} Inspection & Diagnostic`, basePrice: 299, priceUnit: 'fixed', estimatedDuration: 45 },
      { id: `${category.id}-02`, categoryId: category.id, name: `Standard ${category.name} Repair Service`, basePrice: 499, priceUnit: 'fixed', estimatedDuration: 60 },
      { id: `${category.id}-03`, categoryId: category.id, name: `Comprehensive ${category.name} Installation`, basePrice: 999, priceUnit: 'quote', estimatedDuration: 120 },
    ]
  }, [category])

  const relevantWorkers = useMemo(() => {
    const matched = WORKERS.filter((w) =>
      w.skills.some((sk) =>
        sk.categoryName.toLowerCase().includes(category.name.toLowerCase())
      )
    )
    return matched.length > 0 ? matched.slice(0, 3) : WORKERS.slice(0, 3)
  }, [category])

  return (
    <div className="pb-24">
      {/* 1. Category Hero */}
      <div
        className="relative overflow-hidden text-white"
        style={{
          background: `linear-gradient(135deg, #173B35 0%, #1c4b43 55%, ${category.color} 140%)`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pb-16 relative z-10">
          {/* Back button */}
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold backdrop-blur-sm transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span>Back to Services</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
                  style={{ backgroundColor: category.bgColor }}
                >
                  <ServiceIcon icon={category.icon} size={26} color={category.color} />
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-[#E9A34A]">
                  <Star size={13} className="fill-[#E9A34A]" />
                  <span>4.8 Rating</span>
                  <span className="text-white/40">•</span>
                  <span className="text-white/80">350+ reviews in Coimbatore</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
                {category.name} Services
              </h1>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                {category.description}. Certified background-verified technicians equipped with modern tools, arriving within 60 minutes.
              </p>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-3 mt-6 text-xs text-white/90">
                <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-lg">
                  <CheckCircle2 size={14} className="text-[#E9A34A]" />
                  Transparent Pricing
                </span>
                <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-lg">
                  <CheckCircle2 size={14} className="text-[#E9A34A]" />
                  30-Day Service Warranty
                </span>
                <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-lg">
                  <CheckCircle2 size={14} className="text-[#E9A34A]" />
                  No Hidden Charges
                </span>
              </div>
            </div>

            {/* Quick summary card */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 text-white max-w-sm w-full">
              <p className="text-xs font-semibold text-[#E9A34A] uppercase tracking-wider mb-1">
                Fastest Response
              </p>
              <h3 className="text-2xl font-bold mb-2">Need Help Urgently?</h3>
              <p className="text-xs text-white/70 mb-4">
                Average professional arrival time in Coimbatore is 24 minutes.
              </p>
              <Link
                href={`/book/instant?category=${category.slug}`}
                className="w-full block py-3 text-center bg-[#E9A34A] text-[#173B35] font-black rounded-xl text-xs hover:bg-[#fab563] transition-colors shadow-lg"
              >
                Book Instant Dispatch
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-10">
        {/* 2. Available Services Section */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#173B35]">Available Services</h2>
            <p className="text-xs text-gray-500">Fixed rate services with standard equipment and labor included</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoryServices.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:border-[#173B35]/20 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-bold text-gray-900 text-base">{service.name}</h3>
                    <span className="text-sm font-black text-[#173B35] whitespace-nowrap">
                      {formatCurrency(service.basePrice)}
                      {service.priceUnit === 'quote' && '+'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
                    <span className="flex items-center gap-1">
                      <Clock size={13} />
                      ~{service.estimatedDuration} mins
                    </span>
                    <span>•</span>
                    <span className="capitalize">{service.priceUnit} Rate</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[11px] text-gray-500">Includes labor & diagnostics</span>
                  <Link
                    href={`/book/instant?serviceId=${service.id}`}
                    className="px-4 py-2 bg-[#173B35] text-white text-xs font-bold rounded-xl hover:bg-[#1f4d44] transition-colors shadow-sm"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Top Professionals Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#173B35]">
                Top {category.name} Professionals
              </h2>
              <p className="text-xs text-gray-500">
                Highest rated specialists available for direct appointment
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relevantWorkers.map((worker) => (
              <WorkerCard key={worker.id} worker={worker} />
            ))}
          </div>
        </section>
      </div>

      {/* 4. Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 py-3.5 px-4 shadow-2xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div>
            <span className="text-xs text-gray-400 block font-medium">Standard {category.name}</span>
            <span className="text-sm sm:text-base font-extrabold text-[#173B35]">
              Starting from {formatCurrency(categoryServices[0]?.basePrice || 299)}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={`/book/instant?category=${category.slug}`}
              className="px-6 sm:px-8 py-3 bg-[#E9A34A] text-[#173B35] text-xs sm:text-sm font-black rounded-xl hover:bg-[#f2b059] transition-all shadow-md inline-flex items-center gap-2"
            >
              <Zap size={16} />
              <span>Book Now</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

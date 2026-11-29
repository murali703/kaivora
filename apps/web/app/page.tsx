import Link from 'next/link'
import {
  Check,
  CheckCircle2,
  Star,
  ShieldCheck,
  MapPin,
  Clock,
  ArrowRight,
  Sparkles,
  Phone,
  Zap,
  Wrench,
  Snowflake,
  Hammer,
  Paintbrush,
  Tv,
  Droplets,
  Award,
  TrendingUp,
  Users,
  Smartphone,
  CreditCard,
  Headphones,
  Navigation,
  ChevronRight,
  Quote,
} from 'lucide-react'
import { LandingNavbar } from '@/components/landing/LandingNavbar'
import { HeroSearch } from '@/components/landing/HeroSearch'
import { LiveBookingCard } from '@/components/landing/LiveBookingCard'
import { Footer } from '@/components/layout/Footer'

// 8 Core Service Categories
const SERVICE_CATEGORIES = [
  {
    id: 'electrician',
    name: 'Electrician',
    emoji: '⚡',
    iconColor: 'bg-amber-100 text-amber-700 border-amber-200',
    startingPrice: 149,
    description: 'Wiring, MCB tripping, fan installations & emergency switch repairs',
    popularBadge: 'Popular',
    href: '/services?category=electrician',
  },
  {
    id: 'plumber',
    name: 'Plumber',
    emoji: '🔧',
    iconColor: 'bg-blue-100 text-blue-700 border-blue-200',
    startingPrice: 199,
    description: 'Tap leaks, pipe bursts, flush tanks, washbasins & water drainage',
    popularBadge: 'High Demand',
    href: '/services?category=plumber',
  },
  {
    id: 'ac_technician',
    name: 'AC Technician',
    emoji: '❄️',
    iconColor: 'bg-cyan-100 text-cyan-700 border-cyan-200',
    startingPrice: 399,
    description: 'Jet-foam power servicing, gas leaks, cooling diagnostic & installation',
    popularBadge: 'Seasonal Favorite',
    href: '/services?category=ac_technician',
  },
  {
    id: 'carpenter',
    name: 'Carpenter',
    emoji: '🪚',
    iconColor: 'bg-orange-100 text-orange-700 border-orange-200',
    startingPrice: 249,
    description: 'Door lock fitting, custom shelves, bed assembly & hinge alignments',
    popularBadge: null,
    href: '/services?category=carpenter',
  },
  {
    id: 'painter',
    name: 'Painter',
    emoji: '🎨',
    iconColor: 'bg-purple-100 text-purple-700 border-purple-200',
    startingPrice: 999,
    description: 'Interior wall painting, waterproof putty, texture & exterior wash',
    popularBadge: 'Best Value',
    href: '/services?category=painter',
  },
  {
    id: 'appliance_repair',
    name: 'Appliance Repair',
    emoji: '📺',
    iconColor: 'bg-rose-100 text-rose-700 border-rose-200',
    startingPrice: 299,
    description: 'Washing machines, single & double-door refrigerators, microwaves',
    popularBadge: null,
    href: '/services?category=appliance_repair',
  },
  {
    id: 'cleaning',
    name: 'Cleaning',
    emoji: '🧹',
    iconColor: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    startingPrice: 499,
    description: 'Deep bathroom descaling, sofa shampooing & full house sanitization',
    popularBadge: 'Top Rated',
    href: '/services?category=cleaning',
  },
  {
    id: 'ro_technician',
    name: 'RO Technician',
    emoji: '💧',
    iconColor: 'bg-teal-100 text-teal-700 border-teal-200',
    startingPrice: 299,
    description: 'Sediment & carbon filter replacements, RO membrane tuning & TDS check',
    popularBadge: null,
    href: '/services?category=ro_technician',
  },
]

// 3 How It Works Steps
const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Choose Your Service',
    description:
      'Select from 30+ home services with transparent, upfront pricing. Pick your convenient date, time slot, and tell us what needs fixing.',
    icon: Smartphone,
    color: 'from-[#E9A34A] to-[#d68c2d]',
  },
  {
    step: '02',
    title: 'Get a Verified Professional',
    description:
      'Our intelligent local dispatch matches an Aadhaar-verified, skill-tested Coimbatore specialist who arrives at your doorstep on time.',
    icon: ShieldCheck,
    color: 'from-[#173B35] to-[#255e54]',
  },
  {
    step: '03',
    title: 'Pay Securely After Service',
    description:
      'Inspect the completed work to your 100% satisfaction. Pay safely via UPI, Cards, or Cash with a 30-day Kaivora service warranty.',
    icon: CreditCard,
    color: 'from-emerald-600 to-teal-700',
  },
]

// 4 Why Kaivora Features
const WHY_FEATURES = [
  {
    title: 'Verified Professionals',
    tag: '100% Background Checked',
    description:
      'Every technician undergoes strict Aadhaar identity verification, criminal background check, and hands-on skill certification.',
    icon: ShieldCheck,
    iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  },
  {
    title: 'Real-Time Tracking',
    tag: 'Live GPS & Instant ETA',
    description:
      'Track your professional live on the Coimbatore map from dispatch straight to your gate. No more waiting around or guessing.',
    icon: Navigation,
    iconBg: 'bg-blue-50 text-blue-600 border-blue-200',
  },
  {
    title: 'Secure Payments',
    tag: 'Zero Advance Deposit',
    description:
      'Transparent, upfront pricing with automated digital invoices. You pay only after the job is finished and thoroughly tested.',
    icon: CreditCard,
    iconBg: 'bg-amber-50 text-amber-600 border-amber-200',
  },
  {
    title: '24/7 Support',
    tag: 'Dedicated Coimbatore Team',
    description:
      'Our friendly, local support team is ready to assist you anytime via WhatsApp, phone, or in-app support ticketing.',
    icon: Headphones,
    iconBg: 'bg-purple-50 text-purple-600 border-purple-200',
  },
]

// 3 Testimonials
const TESTIMONIALS = [
  {
    name: 'Priya V.',
    location: 'RS Puram, Coimbatore',
    service: 'AC Deep Jet-Servicing',
    avatarInitials: 'PV',
    rating: 5,
    quote:
      'Our master bedroom AC stopped cooling on a blistering Saturday afternoon. I booked Kaivora and Karthik was at our gate in RS Puram within 25 minutes! He did a complete foam jet-wash, cleared the drain block, and checked the refrigerant. Crystal clear pricing without any surprise charges!',
  },
  {
    name: 'Suresh B.',
    location: 'Peelamedu, Coimbatore',
    service: 'Emergency Electrical Repair',
    avatarInitials: 'SB',
    rating: 5,
    quote:
      'Found a burning smell coming from our main distribution board on a Sunday night. Booked an emergency electrician through Kaivora; Murugesan arrived with professional test meters, found the scorched terminal, and replaced it cleanly in 20 minutes. Exceptional speed and safety.',
  },
  {
    name: 'Anandhi K.',
    location: 'Saravanampatti, Coimbatore',
    service: 'Full Home Deep Cleaning',
    avatarInitials: 'AK',
    rating: 5,
    quote:
      'Booked full home cleaning and kitchen chimney servicing before our housewarming ceremony. A team of three arrived in uniform with commercial vacuums and steamers. Every bathroom tile and kitchen slab was left sparkling clean. Will recommend Kaivora to all my tech park colleagues!',
  },
]

// Coimbatore Neighborhoods
const NEIGHBORHOODS = [
  'RS Puram',
  'Peelamedu',
  'Gandhipuram',
  'Saibaba Colony',
  'Saravanampatti',
  'Vadavalli',
  'Singanallur',
  'Ramanathapuram',
  'Kuniyamuthur',
  'Ganapathy',
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F4F5F2] text-gray-900 selection:bg-[#E9A34A] selection:text-[#173B35]">
      {/* Sticky Navigation Bar */}
      <LandingNavbar />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#173B35] via-[#1b433d] to-[#22554d] text-white pt-8 pb-16 lg:pt-14 lg:pb-24">
        {/* Subtle decorative mesh background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(233,163,74,0.22),rgba(23,59,53,0))] pointer-events-none" />
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#E9A34A]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Brand Tagline Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-[#E9A34A]/40 text-[#E9A34A] text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#E9A34A] animate-pulse" />
                <span>Every Service. One Connection.</span>
                <span className="text-white/40 hidden sm:inline">•</span>
                <span className="text-white/80 hidden sm:inline">Coimbatore’s Trusted Hub</span>
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.12] text-white">
                Book Verified Home <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-[#E9A34A] to-amber-300">
                  Services in Coimbatore
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                From emergency electrical repairs to AC jet servicing and full home deep cleaning.
                Connect with Aadhaar-verified specialists with upfront pricing, live tracking, and
                zero surprise bills.
              </p>

              {/* Search Bar Component */}
              <div className="pt-2 flex justify-center lg:justify-start">
                <HeroSearch />
              </div>

              {/* CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/services"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-base font-bold bg-[#E9A34A] text-[#173B35] shadow-xl shadow-[#E9A34A]/25 hover:bg-[#efa74c] hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <span>Book a Service</span>
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/worker/register"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-base font-semibold text-white/90 bg-white/10 hover:bg-white/15 hover:text-white border border-white/20 transition-all backdrop-blur-sm"
                >
                  <span>Join as a Professional</span>
                  <ChevronRight size={16} className="text-[#E9A34A]" />
                </Link>
              </div>

              {/* Micro Trust Indicators */}
              <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-white/70">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#E9A34A]" />
                  <span>Transparent Upfront Rates</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#E9A34A]" />
                  <span>30-Day Service Guarantee</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#E9A34A]" />
                  <span>Aadhaar Verified Specialists</span>
                </div>
              </div>
            </div>

            {/* Right Visual & Animated Live Booking Card */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
              {/* Live Booking Card (animated floating) */}
              <div className="w-full flex justify-center">
                <LiveBookingCard />
              </div>

              {/* Mini Quick Highlights Card below */}
              <div className="mt-6 w-full max-w-sm sm:max-w-md bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-white/90 shadow-xl hidden sm:block">
                <div className="flex items-center justify-between text-xs font-semibold mb-2 text-white/80">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={13} className="text-[#E9A34A]" />
                    Coverage Zone
                  </span>
                  <span className="text-[#E9A34A]">All Coimbatore PIN Codes</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {NEIGHBORHOODS.slice(0, 6).map((area) => (
                    <span
                      key={area}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-white/10 text-white/80 border border-white/10"
                    >
                      {area}
                    </span>
                  ))}
                  <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#E9A34A]/20 text-[#E9A34A] font-medium">
                    +18 More
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* STATS BAR */}
          <div className="mt-14 pt-8 border-t border-white/15">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="text-2xl sm:text-4xl font-black text-[#E9A34A] tracking-tight">
                  10,000+
                </div>
                <div className="text-xs sm:text-sm font-medium text-white/80 mt-1">
                  Happy Customers
                </div>
                <div className="text-[11px] text-white/50 mt-0.5">Across Coimbatore</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="text-2xl sm:text-4xl font-black text-[#E9A34A] tracking-tight">
                  500+
                </div>
                <div className="text-xs sm:text-sm font-medium text-white/80 mt-1">
                  Verified Professionals
                </div>
                <div className="text-[11px] text-white/50 mt-0.5">Background Checked</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="text-2xl sm:text-4xl font-black text-[#E9A34A] tracking-tight">
                  30+
                </div>
                <div className="text-xs sm:text-sm font-medium text-white/80 mt-1">
                  Service Types
                </div>
                <div className="text-[11px] text-white/50 mt-0.5">Home & Commercial</div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="text-2xl sm:text-4xl font-black text-[#E9A34A] tracking-tight flex items-center justify-center gap-1">
                  <span>4.9</span>
                  <Star size={22} className="fill-[#E9A34A] text-[#E9A34A] inline" />
                </div>
                <div className="text-xs sm:text-sm font-medium text-white/80 mt-1">
                  Average Rating
                </div>
                <div className="text-[11px] text-white/50 mt-0.5">Based on 8,400+ reviews</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICE CATEGORIES SECTION */}
      <section id="services" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#173B35]/10 text-[#173B35] text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles size={13} className="text-[#E9A34A]" />
              Popular Categories
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-[#173B35] tracking-tight">
              Explore Our Core Home Services
            </h2>
            <p className="text-gray-600 mt-2 text-sm sm:text-base max-w-xl">
              Choose from 8 top categories with upfront, competitive pricing. Book verified
              specialists in under a minute.
            </p>
          </div>

          <div className="mt-4 md:mt-0">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#173B35] hover:text-[#E9A34A] transition-colors group"
            >
              <span>View All 30+ Services</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* 8 Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {SERVICE_CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group relative bg-white rounded-2xl p-6 border border-gray-200/80 hover:border-[#E9A34A] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Top Badge & Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl border shadow-sm group-hover:scale-110 transition-transform ${category.iconColor}`}
                  >
                    <span>{category.emoji}</span>
                  </div>
                  {category.popularBadge && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E9A34A]/15 text-[#173B35] border border-[#E9A34A]/30">
                      {category.popularBadge}
                    </span>
                  )}
                </div>

                {/* Name */}
                <h3 className="text-lg font-bold text-[#173B35] group-hover:text-[#E9A34A] transition-colors">
                  {category.name}
                </h3>

                {/* Description */}
                <p className="text-xs text-gray-500 mt-1.5 leading-relaxed line-clamp-2">
                  {category.description}
                </p>
              </div>

              {/* Bottom Price & Link */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold block">
                    Starting at
                  </span>
                  <span className="text-base font-black text-[#173B35]">
                    From ₹{category.startingPrice}
                  </span>
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-50 group-hover:bg-[#E9A34A] text-gray-400 group-hover:text-[#173B35] flex items-center justify-center transition-colors">
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-20 bg-white border-y border-gray-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#173B35]/10 text-[#173B35] text-xs font-bold uppercase tracking-wider mb-2">
              <Clock size={13} className="text-[#E9A34A]" />
              Seamless Experience
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-[#173B35] tracking-tight">
              How KAIVORA Works
            </h2>
            <p className="text-gray-600 mt-2 text-sm sm:text-base">
              Say goodbye to unverified brokers and endless phone calls. Three simple steps to
              flawless home maintenance.
            </p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Desktop connecting lines */}
            <div className="hidden md:block absolute top-24 left-[18%] right-[18%] h-0.5 bg-gradient-to-r from-[#E9A34A] via-[#173B35] to-emerald-600 -z-0 opacity-25" />

            {HOW_IT_WORKS_STEPS.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.step}
                  className="relative z-10 bg-[#F4F5F2] rounded-3xl p-8 border border-gray-200/70 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center group"
                >
                  {/* Step pill */}
                  <span className="absolute -top-3.5 px-3 py-1 rounded-full bg-[#173B35] text-[#E9A34A] text-xs font-black tracking-wider uppercase shadow-md">
                    Step {step.step}
                  </span>

                  {/* Icon Circle */}
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} text-white flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 transition-transform`}
                  >
                    <Icon size={28} />
                  </div>

                  <h3 className="text-xl font-bold text-[#173B35] mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              )
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#173B35] text-white text-sm font-bold hover:bg-[#1f4e46] shadow-md transition-colors"
            >
              <span>Try Booking a Service</span>
              <ArrowRight size={16} className="text-[#E9A34A]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY KAIVORA SECTION */}
      <section id="why-kaivora" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#173B35]/10 text-[#173B35] text-xs font-bold uppercase tracking-wider mb-2">
            <ShieldCheck size={13} className="text-[#E9A34A]" />
            The Kaivora Promise
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-[#173B35] tracking-tight">
            Why Coimbatore Chooses KAIVORA
          </h2>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">
            We built Kaivora from the ground up to solve the lack of reliability, transparency, and
            safety in home maintenance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_FEATURES.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="bg-white rounded-2xl p-6 border border-gray-200/80 hover:border-[#173B35]/30 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 border ${feature.iconBg}`}
                  >
                    <Icon size={24} />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#E9A34A] block mb-1">
                    {feature.tag}
                  </span>
                  <h3 className="text-lg font-bold text-[#173B35] mb-2">{feature.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 5. WORKER CTA (Full-Width Deep Forest Green) */}
      <section className="bg-[#173B35] text-white py-20 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#E9A34A]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#E9A34A] text-xs font-bold uppercase tracking-wider border border-[#E9A34A]/30">
                <Users size={13} />
                <span>Join As A Professional Partner</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                Are You a Skilled Professional in Coimbatore?
              </h2>

              <p className="text-base text-white/80 leading-relaxed max-w-2xl">
                Earn ₹35,000 to ₹60,000+ monthly with consistent customer bookings across your
                preferred neighborhoods. Work independently, set your own schedule, and enjoy
                instant payouts.
              </p>

              {/* 4 Partner Perks */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2.5 text-sm text-white/90">
                  <div className="w-5 h-5 rounded-full bg-[#E9A34A] text-[#173B35] flex items-center justify-center shrink-0">
                    <Check size={13} className="stroke-[3]" />
                  </div>
                  <span>0% Commission for First 30 Days</span>
                </div>

                <div className="flex items-center gap-2.5 text-sm text-white/90">
                  <div className="w-5 h-5 rounded-full bg-[#E9A34A] text-[#173B35] flex items-center justify-center shrink-0">
                    <Check size={13} className="stroke-[3]" />
                  </div>
                  <span>Instant Daily UPI / Bank Payouts</span>
                </div>

                <div className="flex items-center gap-2.5 text-sm text-white/90">
                  <div className="w-5 h-5 rounded-full bg-[#E9A34A] text-[#173B35] flex items-center justify-center shrink-0">
                    <Check size={13} className="stroke-[3]" />
                  </div>
                  <span>Flexible Working Hours & Radius</span>
                </div>

                <div className="flex items-center gap-2.5 text-sm text-white/90">
                  <div className="w-5 h-5 rounded-full bg-[#E9A34A] text-[#173B35] flex items-center justify-center shrink-0">
                    <Check size={13} className="stroke-[3]" />
                  </div>
                  <span>Free Safety Gear & ₹3L Insurance</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                <Link
                  href="/worker/register"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold bg-[#E9A34A] text-[#173B35] shadow-xl hover:bg-[#efa74c] hover:scale-105 active:scale-95 transition-all"
                >
                  <span>Join as a Professional</span>
                  <ArrowRight size={18} />
                </Link>

                <div className="text-xs text-white/70 flex items-center gap-2">
                  <Phone size={14} className="text-[#E9A34A]" />
                  <span>
                    Partner Support Helpline: <strong className="text-white">+91 98421 56789</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Card */}
            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E9A34A]">
                    Partner Spotlight
                  </span>
                  <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    Actively Onboarding
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-black/20 border border-white/10">
                    <div className="text-xs text-white/60">Top Performer Monthly Payout</div>
                    <div className="text-3xl font-black text-[#E9A34A] mt-0.5">₹58,400</div>
                    <div className="text-[11px] text-white/70 mt-1">
                      Electrician Partner in RS Puram & Saibaba Colony
                    </div>
                  </div>

                  <blockquote className="text-sm text-white/90 italic leading-relaxed">
                    &ldquo;Since joining Kaivora 6 months ago, I get 4 to 6 consistent local service
                    calls every single day. Daily payments directly to my GPay make life completely
                    stress-free.&rdquo;
                  </blockquote>

                  <div className="flex items-center gap-3 pt-2">
                    <div className="w-10 h-10 rounded-full bg-[#E9A34A] text-[#173B35] font-black flex items-center justify-center text-sm">
                      RM
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">Rajendran M.</div>
                      <div className="text-xs text-white/60">
                        Senior Electrician • 1,180+ Completed Jobs
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#173B35]/10 text-[#173B35] text-xs font-bold uppercase tracking-wider mb-2">
            <Star size={13} className="text-[#E9A34A] fill-[#E9A34A]" />
            Real Customer Reviews
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-[#173B35] tracking-tight">
            Loved by Coimbatore Residents
          </h2>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">
            See what your neighbors in RS Puram, Peelamedu, and Saravanampatti have to say about
            Kaivora.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-3xl p-7 border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Rating stars & Quote Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-[#E9A34A]">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-[#E9A34A]" />
                    ))}
                  </div>
                  <Quote size={20} className="text-gray-300" />
                </div>

                {/* Service Tag */}
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 mb-3">
                  {t.service}
                </span>

                {/* Quote */}
                <p className="text-sm text-gray-700 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              {/* Author */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#173B35] text-[#E9A34A] font-bold flex items-center justify-center text-xs shrink-0">
                  {t.avatarInitials}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#173B35]">{t.name}</h4>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <MapPin size={11} className="text-[#E9A34A]" />
                    <span>{t.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. APP DOWNLOAD SECTION */}
      <section className="py-20 bg-white border-t border-gray-200/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#173B35] to-[#1e4e45] rounded-3xl p-8 sm:p-12 lg:p-16 text-white shadow-2xl relative overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#E9A34A]/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#E9A34A] text-xs font-bold uppercase tracking-wider border border-[#E9A34A]/30">
                  <Smartphone size={14} />
                  <span>Mobile Experience</span>
                </div>

                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                  Download the KAIVORA App
                </h2>

                <p className="text-base text-white/80 leading-relaxed max-w-xl">
                  Enjoy the fastest way to book trusted home services in Coimbatore. Get live
                  technician GPS tracking, in-app chat, and exclusive introductory discounts.
                </p>

                {/* Feature bullets */}
                <div className="space-y-2.5 pt-2 text-sm text-white/90">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-[#E9A34A] shrink-0" />
                    <span>One-tap instant booking for 30+ services</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-[#E9A34A] shrink-0" />
                    <span>Live GPS map tracking with minute-by-minute ETA</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-[#E9A34A] shrink-0" />
                    <span>Direct chat & calling with assigned technicians</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-[#E9A34A] shrink-0" />
                    <span>Special introductory ₹150 OFF on your first 2 bookings</span>
                  </div>
                </div>

                {/* App Store & Google Play Buttons */}
                <div className="pt-4 flex flex-wrap items-center gap-4">
                  {/* Apple App Store */}
                  <div className="cursor-pointer flex items-center gap-3 px-5 py-3 rounded-xl bg-black/60 hover:bg-black/80 text-white border border-white/20 shadow-lg hover:scale-105 transition-all">
                    <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.63-.77 1.06-1.85.94-2.93-.93.04-2.03.62-2.69 1.39-.58.67-1.09 1.77-.96 2.82 1.04.08 2.08-.51 2.71-1.28z" />
                    </svg>
                    <div className="text-left">
                      <div className="text-[10px] uppercase tracking-wider text-white/60">
                        Download on the
                      </div>
                      <div className="text-sm font-bold tracking-tight">App Store</div>
                    </div>
                  </div>

                  {/* Google Play */}
                  <div className="cursor-pointer flex items-center gap-3 px-5 py-3 rounded-xl bg-black/60 hover:bg-black/80 text-white border border-white/20 shadow-lg hover:scale-105 transition-all">
                    <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                      <path d="M3.609 1.814L13.792 12 3.61 22.186a2.22 2.22 0 0 1-.61-.924V2.738c.15-.36.375-.68.61-.924zm11.242 11.245l2.45 2.45-11.45 6.611 9-9.061zm0-2.118l-9-9.061 11.45 6.611-2.45 2.45zm1.474 1.059l3.52 2.032c.98.566.98 1.488 0 2.054l-3.52 2.032-2.193-2.193 2.193-1.925z" />
                    </svg>
                    <div className="text-left">
                      <div className="text-[10px] uppercase tracking-wider text-white/60">
                        Get it on
                      </div>
                      <div className="text-sm font-bold tracking-tight">Google Play</div>
                    </div>
                  </div>
                </div>

                {/* Available in Coimbatore highlight */}
                <div className="pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#E9A34A] mb-2">
                    <MapPin size={14} />
                    <span>Now Available Across Coimbatore:</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 text-xs text-white/70">
                    {NEIGHBORHOODS.map((area) => (
                      <span
                        key={area}
                        className="px-2 py-0.5 rounded-md bg-white/10 text-white/90 border border-white/10"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Phone Mockup Card */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-xs bg-slate-900 rounded-[2.5rem] p-3 shadow-2xl border-4 border-slate-700">
                  {/* Phone notch */}
                  <div className="w-24 h-4 bg-slate-800 rounded-full mx-auto mb-3" />

                  {/* Screen Content */}
                  <div className="bg-[#F4F5F2] rounded-[2rem] p-4 text-gray-900 space-y-4">
                    {/* App header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <div className="w-6 h-6 rounded-md bg-[#173B35] text-[#E9A34A] flex items-center justify-center font-black text-xs">
                          K
                        </div>
                        <span className="text-xs font-black text-[#173B35]">KAIVORA</span>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                        Live Tracking
                      </span>
                    </div>

                    {/* Active booking banner */}
                    <div className="bg-[#173B35] text-white p-3.5 rounded-2xl space-y-2">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-white/70">Job ID: #KV-8921</span>
                        <span className="text-[#E9A34A] font-bold">12 mins ETA</span>
                      </div>
                      <div className="text-sm font-bold">AC Foam Jet Servicing</div>
                      <div className="text-xs text-white/80">Pro: Senthil Kumar (4.9 ★)</div>
                      <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-[#E9A34A] h-full w-3/4 rounded-full" />
                      </div>
                    </div>

                    {/* Quick services */}
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold text-gray-700">Quick Book</span>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 rounded-xl bg-white border border-gray-200 text-center font-bold text-[#173B35]">
                          ⚡ Electrician
                        </div>
                        <div className="p-2.5 rounded-xl bg-white border border-gray-200 text-center font-bold text-[#173B35]">
                          🔧 Plumber
                        </div>
                      </div>
                    </div>

                    {/* Bottom CTA in phone */}
                    <div className="pt-1">
                      <button className="w-full py-2.5 bg-[#E9A34A] text-[#173B35] rounded-xl text-xs font-bold shadow-md">
                        Book Next Service
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER SECTION */}
      <Footer />
    </div>
  )
}

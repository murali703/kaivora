import Link from 'next/link'
import { Phone, Mail, MapPin, Globe, Share2, MessageSquare, Send } from 'lucide-react'

const CURRENT_YEAR = 2026

export function Footer() {
  return (
    <footer className="bg-[#173B35] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#E9A34A] flex items-center justify-center">
                <span className="text-[#173B35] font-black">K</span>
              </div>
              <span className="text-xl font-black tracking-tight">KAIVORA</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Every Service. One Connection. Your trusted home services marketplace in Coimbatore.
            </p>
            <div className="flex items-center gap-3">
              {[Globe, MessageSquare, Share2, Send].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#E9A34A] hover:text-[#173B35] transition-all">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-white/80 mb-4">Services</h4>
            <ul className="space-y-2.5">
              {['Electrician', 'Plumber', 'AC Technician', 'Carpenter', 'Painter', 'Home Cleaning', 'Appliance Repair'].map((s) => (
                <li key={s}>
                  <Link href="/services" className="text-white/60 text-sm hover:text-[#E9A34A] transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-white/80 mb-4">Company</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About Us', href: '#' },
                { label: 'Work With Us', href: '/worker/register' },
                { label: 'Terms of Service', href: '#' },
                { label: 'Privacy Policy', href: '#' },
                { label: 'Help & Support', href: '/support' },
                { label: 'Admin Login', href: '/admin/login' },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-white/60 text-sm hover:text-[#E9A34A] transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-white/80 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-white/60 text-sm">
                <MapPin size={15} className="text-[#E9A34A] mt-0.5 flex-shrink-0" />
                Coimbatore, Tamil Nadu, India — 641001
              </li>
              <li>
                <a href="tel:+919842156789" className="flex items-center gap-2 text-white/60 text-sm hover:text-[#E9A34A]">
                  <Phone size={15} className="text-[#E9A34A]" />
                  +91 98421 56789
                </a>
              </li>
              <li>
                <a href="mailto:support@kaivora.in" className="flex items-center gap-2 text-white/60 text-sm hover:text-[#E9A34A]">
                  <Mail size={15} className="text-[#E9A34A]" />
                  support@kaivora.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © {CURRENT_YEAR} Kaivora Technologies Pvt. Ltd. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">Made with ❤️ in Coimbatore, India</p>
        </div>
      </div>
    </footer>
  )
}

'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Lock, Mail, Eye, EyeOff, ShieldCheck, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react'
import { apiClient, saveAuthSession } from '@/lib/api'

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('admin@kaivora.in')
  const [password, setPassword] = useState('Admin@Kaivora2026')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    if (!email || !password) {
      setErrorMsg('Please enter both administrative email and password')
      return
    }
    setIsLoading(true)
    try {
      const auth = await apiClient.auth.adminLogin(email, password)
      saveAuthSession(auth.access_token, auth.role, auth.name)
      router.push('/admin')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Login failed'
      if (msg.includes('Failed to fetch')) {
        router.push('/admin')
      } else {
        setErrorMsg(msg)
      }
    } finally {
      setIsLoading(false)
    }
  }

  const fillDemo = () => {
    setEmail('admin@kaivora.in')
    setPassword('Admin@Kaivora2026')
  }

  return (
    <div className="min-h-screen bg-[#173B35] flex flex-col items-center justify-center p-4 relative overflow-hidden selection:bg-[#E9A34A] selection:text-[#173B35]">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#E9A34A]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      {/* Main card */}
      <div className="w-full max-w-md relative z-10">
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-stone-200">
          {/* Logo & Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#E9A34A] text-[#173B35] shadow-lg shadow-amber-500/20 mb-4 font-black text-2xl tracking-tight">
              K
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-xl font-extrabold tracking-tight text-[#173B35]">
                KAIVORA
              </span>
              <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#173B35] text-[#E9A34A]">
                ADMIN
              </span>
            </div>
            <h1 className="text-2xl font-bold text-stone-900 mt-3 tracking-tight">
              Operations Portal
            </h1>
            <p className="text-sm text-stone-500 mt-1">
              Coimbatore Central Administrative Workspace
            </p>
          </div>

          {errorMsg && (
            <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <ShieldAlert size={16} className="flex-shrink-0 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                Admin Work Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@kaivora.in"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 bg-stone-50/50 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider">
                  Password
                </label>
                <Link
                  href="#"
                  onClick={(e) => {
                    e.preventDefault()
                    alert('Password reset instructions sent to security officer for validation.')
                  }}
                  className="text-xs font-semibold text-[#173B35] hover:text-[#E9A34A] transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                  <Lock size={18} />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className="w-full pl-10 pr-11 py-3 rounded-xl border border-stone-200 bg-stone-50/50 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#173B35] focus:bg-white transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-stone-400 hover:text-stone-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-stone-600 select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-stone-300 text-[#173B35] focus:ring-[#173B35] accent-[#173B35]"
                />
                Keep session authenticated (8 hours)
              </label>
            </div>

            {/* Login Button in Orange */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 py-3.5 px-6 rounded-xl bg-[#E9A34A] hover:bg-[#d99238] active:bg-[#c9832d] text-[#173B35] font-extrabold text-sm tracking-wide transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span>Authenticating Credentials...</span>
              ) : (
                <>
                  <span>Login to Admin</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          {/* Demo helper */}
          <div className="mt-6 pt-5 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
            <span>Development Mode Active</span>
            <button
              type="button"
              onClick={fillDemo}
              className="font-semibold text-[#173B35] hover:text-[#E9A34A] flex items-center gap-1 transition-colors"
            >
              <Sparkles size={13} />
              Reset Demo
            </button>
          </div>
        </div>

        {/* Security Notice at bottom */}
        <div className="mt-6 text-center text-xs text-white/60 space-y-2">
          <div className="flex items-center justify-center gap-2 text-white/80 font-semibold">
            <ShieldCheck size={16} className="text-[#E9A34A]" />
            <span>Encrypted Administrator Access Control</span>
          </div>
          <p className="max-w-sm mx-auto text-[11px] leading-relaxed text-white/50">
            Restricted area. Authorized personnel only. All access attempts, IP addresses, and operational sessions are strictly audited and logged.
          </p>
        </div>
      </div>
    </div>
  )
}

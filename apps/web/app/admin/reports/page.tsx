'use client'

import { useState } from 'react'
import {
  FileText, Download, Calendar, Clock, CheckCircle2,
  FileSpreadsheet, FileCode, Mail, Bell, RefreshCw,
  TrendingUp, Users, ShieldAlert, Award, Check
} from 'lucide-react'

type ReportPeriod = 'Last 7 Days' | 'Last 30 Days' | 'Last 90 Days' | 'Custom'
type ReportFormat = 'CSV' | 'PDF'

interface ReportCardConfig {
  id: string
  name: string
  description: string
  formats: ReportFormat[]
  defaultFormat: ReportFormat
  icon: any
  badgeColor: string
}

const REPORT_TYPES: ReportCardConfig[] = [
  {
    id: 'rev-report',
    name: 'Revenue & Financial Report',
    description: 'Detailed platform GMV, category turnover, payment gateway processing fees, and net retained 10% commission.',
    formats: ['CSV', 'PDF'],
    defaultFormat: 'CSV',
    icon: TrendingUp,
    badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  {
    id: 'booking-summary',
    name: 'Booking Summary Log',
    description: 'Full dispatch logs with customer ID, assigned worker partner, completion timestamps, service addresses, and invoice IDs.',
    formats: ['CSV'],
    defaultFormat: 'CSV',
    icon: FileSpreadsheet,
    badgeColor: 'bg-blue-50 text-blue-800 border-blue-200',
  },
  {
    id: 'worker-performance',
    name: 'Worker Performance & Ratings',
    description: 'Partner acceptance rates, customer reviews, on-time arrival metrics, warranty revisits, and disciplinary records.',
    formats: ['PDF'],
    defaultFormat: 'PDF',
    icon: Award,
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  {
    id: 'customer-activity',
    name: 'Customer Activity & LTV',
    description: 'User cohort metrics, repeat booking frequency, area-wise order frequency, churn rate, and wallet usage.',
    formats: ['CSV'],
    defaultFormat: 'CSV',
    icon: Users,
    badgeColor: 'bg-purple-50 text-purple-800 border-purple-200',
  },
  {
    id: 'commission-payout',
    name: 'Commission & Tax Invoice Report',
    description: 'Monthly platform revenue breakdown, 18% GST output tax calculations, and net worker bank IMPS disbursements.',
    formats: ['CSV'],
    defaultFormat: 'CSV',
    icon: FileText,
    badgeColor: 'bg-stone-100 text-stone-800 border-stone-200',
  },
  {
    id: 'complaints-summary',
    name: 'Disputes & Quality Audits',
    description: 'Formal ticket records, customer dispute reasons, resolution TAT, refund disbursements, and partner penalties.',
    formats: ['PDF'],
    defaultFormat: 'PDF',
    icon: ShieldAlert,
    badgeColor: 'bg-red-50 text-red-800 border-red-200',
  },
]

interface DownloadItem {
  id: string
  name: string
  period: string
  format: ReportFormat
  date: string
  size: string
  status: 'Ready' | 'Processing'
}

const INITIAL_DOWNLOADS: DownloadItem[] = [
  { id: 'DL-901', name: 'Revenue & Financial Report', period: 'Last 30 Days', format: 'CSV', date: 'Today, 02:15 PM', size: '1.4 MB', status: 'Ready' },
  { id: 'DL-900', name: 'Worker Performance & Ratings', period: 'Last 7 Days', format: 'PDF', date: 'Yesterday, 05:40 PM', size: '3.8 MB', status: 'Ready' },
  { id: 'DL-899', name: 'Disputes & Quality Audits', period: 'Last 30 Days', format: 'PDF', date: '23 Nov 2026', size: '2.1 MB', status: 'Ready' },
  { id: 'DL-898', name: 'Commission & Tax Invoice Report', period: 'Oct 2026', format: 'CSV', date: '01 Nov 2026', size: '890 KB', status: 'Ready' },
]

export default function ReportsPage() {
  const [selectedPeriods, setSelectedPeriods] = useState<Record<string, ReportPeriod>>({
    'rev-report': 'Last 30 Days',
    'booking-summary': 'Last 30 Days',
    'worker-performance': 'Last 7 Days',
    'customer-activity': 'Last 30 Days',
    'commission-payout': 'Last 30 Days',
    'complaints-summary': 'Last 30 Days',
  })

  const [selectedFormats, setSelectedFormats] = useState<Record<string, ReportFormat>>({
    'rev-report': 'CSV',
    'booking-summary': 'CSV',
    'worker-performance': 'PDF',
    'customer-activity': 'CSV',
    'commission-payout': 'CSV',
    'complaints-summary': 'PDF',
  })

  const [recentDownloads, setRecentDownloads] = useState<DownloadItem[]>(INITIAL_DOWNLOADS)
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const [generatingId, setGeneratingId] = useState<string | null>(null)

  // Scheduled reports state
  const [weeklyActive, setWeeklyActive] = useState(true)
  const [monthlyActive, setMonthlyActive] = useState(true)
  const [recipientEmail, setRecipientEmail] = useState('finance@kaivora.com, ceo@kaivora.com')

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  const handleGenerate = (config: ReportCardConfig) => {
    setGeneratingId(config.id)
    const period = selectedPeriods[config.id] || 'Last 30 Days'
    const format = selectedFormats[config.id] || config.defaultFormat

    setTimeout(() => {
      setGeneratingId(null)
      const newDl: DownloadItem = {
        id: `DL-${Math.floor(100 + Math.random() * 900)}`,
        name: config.name,
        period,
        format,
        date: 'Just now',
        size: format === 'PDF' ? '2.8 MB' : '1.2 MB',
        status: 'Ready',
      }
      setRecentDownloads([newDl, ...recentDownloads])
      showToast(`${config.name} (${format}) generated successfully. Download started.`)
    }, 1200)
  }

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-[#173B35] text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 border border-[#E9A34A]/40 text-sm animate-in fade-in slide-in-from-top-2">
          <Check size={18} className="text-[#E9A34A]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#173B35] tracking-tight">
            Reports & Exports
          </h1>
          <p className="text-stone-500 text-sm mt-0.5">
            Generate on-demand CSV data extracts, executive PDF audits, and configure recurring automated digests
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-stone-600 bg-white px-3.5 py-2 rounded-xl border border-stone-200 shadow-sm">
          <Clock size={16} className="text-[#E9A34A]" />
          <span>Auto-sync with PostgreSQL DB</span>
        </div>
      </div>

      {/* Report Type Cards in Grid (6 Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {REPORT_TYPES.map((cfg) => {
          const Icon = cfg.icon
          const currentPeriod = selectedPeriods[cfg.id] || 'Last 30 Days'
          const currentFormat = selectedFormats[cfg.id] || cfg.defaultFormat
          const isGenerating = generatingId === cfg.id

          return (
            <div
              key={cfg.id}
              className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Header row */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#173B35]/10 text-[#173B35] flex items-center justify-center flex-shrink-0">
                    <Icon size={20} />
                  </div>
                  <div className="flex items-center gap-1.5">
                    {cfg.formats.map((fmt) => (
                      <button
                        key={fmt}
                        onClick={() =>
                          setSelectedFormats({ ...selectedFormats, [cfg.id]: fmt })
                        }
                        className={`px-2 py-0.5 rounded text-[10px] font-black uppercase transition-all ${
                          currentFormat === fmt
                            ? 'bg-[#173B35] text-white'
                            : 'bg-stone-100 text-stone-500 hover:text-stone-800'
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>

                <h3 className="font-bold text-base text-[#173B35]">{cfg.name}</h3>
                <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                  {cfg.description}
                </p>
              </div>

              {/* Controls */}
              <div className="mt-5 pt-4 border-t border-stone-100 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-stone-400 font-medium">Select Period:</span>
                  <select
                    value={currentPeriod}
                    onChange={(e) =>
                      setSelectedPeriods({
                        ...selectedPeriods,
                        [cfg.id]: e.target.value as ReportPeriod,
                      })
                    }
                    className="p-1.5 rounded-lg border border-stone-200 bg-stone-50 text-xs font-semibold text-stone-800 focus:outline-none focus:ring-1 focus:ring-[#173B35]"
                  >
                    <option value="Last 7 Days">Last 7 Days</option>
                    <option value="Last 30 Days">Last 30 Days</option>
                    <option value="Last 90 Days">Last 90 Days</option>
                    <option value="Custom">Custom Date Range</option>
                  </select>
                </div>

                <button
                  onClick={() => handleGenerate(cfg)}
                  disabled={isGenerating}
                  className="w-full py-2.5 rounded-xl bg-[#173B35] hover:bg-[#1f4c44] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw size={14} className="animate-spin text-[#E9A34A]" />
                      <span>Generating Report...</span>
                    </>
                  ) : (
                    <>
                      <Download size={14} className="text-[#E9A34A]" />
                      <span>Generate & Download ({currentFormat})</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Scheduled Reports Section */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E9A34A]/20 text-[#173B35] flex items-center justify-center">
              <Clock size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#173B35]">Automated Scheduled Reports</h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Automatically dispatch consolidated CSV and executive PDF summaries to leadership emails
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
            Active Cron
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {/* Weekly Summary */}
          <div className="p-4 rounded-xl border border-stone-200 bg-stone-50 flex items-center justify-between">
            <div>
              <div className="font-bold text-sm text-stone-900">Weekly Operations Digest</div>
              <div className="text-xs text-stone-500 mt-0.5">
                Delivered every Monday at 07:00 AM IST (Bookings + Quality SLA)
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={weeklyActive}
                onChange={() => setWeeklyActive(!weeklyActive)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#173B35]" />
            </label>
          </div>

          {/* Monthly Finance Summary */}
          <div className="p-4 rounded-xl border border-stone-200 bg-stone-50 flex items-center justify-between">
            <div>
              <div className="font-bold text-sm text-stone-900">Monthly Financial Statement</div>
              <div className="text-xs text-stone-500 mt-0.5">
                Delivered on 1st of every month at 09:00 AM IST (GMV + GST + Payouts)
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={monthlyActive}
                onChange={() => setMonthlyActive(!monthlyActive)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#173B35]" />
            </label>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 flex-1">
            <Mail size={16} className="text-stone-400" />
            <span className="font-semibold text-stone-700 whitespace-nowrap">Recipients:</span>
            <input
              type="text"
              value={recipientEmail}
              onChange={(e) => setRecipientEmail(e.target.value)}
              className="flex-1 px-3 py-1.5 rounded-lg border border-stone-200 text-stone-800 font-mono text-xs focus:outline-none focus:ring-1 focus:ring-[#173B35]"
            />
          </div>
          <button
            onClick={() => showToast('Scheduled email preferences saved.')}
            className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold transition-colors"
          >
            Update Recipients
          </button>
        </div>
      </div>

      {/* Recent Downloads Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-stone-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#173B35]">Recent Generated Downloads</h2>
            <p className="text-xs text-stone-500 mt-0.5">Historical downloads generated in the last 30 days</p>
          </div>
          <span className="text-xs font-mono text-stone-400">{recentDownloads.length} Archives</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50/80 border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500 font-bold">
                <th className="py-3 px-4">Download ID</th>
                <th className="py-3 px-4">Report Name</th>
                <th className="py-3 px-4">Date Range / Period</th>
                <th className="py-3 px-4 text-center">Format</th>
                <th className="py-3 px-4">Generated At</th>
                <th className="py-3 px-4 text-right">File Size</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs">
              {recentDownloads.map((item) => (
                <tr key={item.id} className="hover:bg-stone-50/70 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#173B35]">
                    {item.id}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-stone-900">
                    {item.name}
                  </td>
                  <td className="py-3.5 px-4 text-stone-600 font-medium">
                    {item.period}
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                        item.format === 'PDF'
                          ? 'bg-red-50 text-red-700 border border-red-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      {item.format}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-stone-500">
                    {item.date}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-stone-600">
                    {item.size}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => showToast(`Downloading ${item.name} (${item.format})...`)}
                      className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-[#173B35] hover:text-white text-[#173B35] font-semibold text-xs transition-colors inline-flex items-center gap-1.5"
                    >
                      <Download size={13} />
                      <span>Download</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

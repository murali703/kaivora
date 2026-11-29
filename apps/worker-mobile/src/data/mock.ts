export const WORKER_PROFILE = {
  id: 'wkr-01',
  name: 'Rajan Kumar',
  phone: '+91 98765 43210',
  verificationStatus: 'approved' as const,
  rating: 4.8,
  completedJobs: 318,
  todayEarnings: 1450,
  commissionRate: 0.1,
  skills: ['Fan Installation', 'Switch Board Repair', 'Light Fitting'],
  serviceAreas: ['RS Puram', 'Saibaba Colony', 'Peelamedu', 'Gandhipuram'],
}

export const INCOMING_REQUESTS = [
  {
    id: 'req-101',
    bookingNumber: 'KAI-2024-001241',
    serviceName: 'Fan Installation',
    customerName: 'Priya Venkatesh',
    area: 'RS Puram',
    address: '14, Diwan Bahadur Road, RS Puram, Coimbatore',
    distanceKm: 1.4,
    estimatedPrice: 299,
    workerEarning: 269,
    bookingType: 'Instant',
  },
  {
    id: 'req-102',
    bookingNumber: 'KAI-2024-001242',
    serviceName: 'Switch Board Repair',
    customerName: 'Suresh Babu',
    area: 'Saibaba Colony',
    address: '88, NSR Road, Saibaba Colony, Coimbatore',
    distanceKm: 2.8,
    estimatedPrice: 199,
    workerEarning: 179,
    bookingType: 'Scheduled · 03:00 PM',
  },
]

export const PAYOUT_HISTORY = [
  { id: 'pay-01', date: 'Nov 24, 2024', gross: 500, commission: 50, net: 450, status: 'Settled' },
  { id: 'pay-02', date: 'Nov 22, 2024', gross: 1200, commission: 120, net: 1080, status: 'Settled' },
  { id: 'pay-03', date: 'Nov 20, 2024', gross: 349, commission: 35, net: 314, status: 'Settled' },
]

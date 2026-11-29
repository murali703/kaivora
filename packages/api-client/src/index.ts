export interface AuthTokenResponse {
  access_token: string
  token_type: string
  user_id: string
  role: string
  name: string
}

export interface SendOtpResponse {
  message: string
  phone: string
  expires_in_seconds: number
  provider: string
  dev_otp?: string
}

export interface MapsEstimateResponse {
  provider: string
  distance_km: number
  eta_minutes: number
}

export interface BookingRealtimeEvent {
  type: string
  booking_id: string
  status?: string
  latitude?: number
  longitude?: number
  content?: string
  sender_name?: string
}

export class KaivoraApiClient {
  private baseUrl: string
  private token: string | null = null

  constructor(baseUrl = 'http://localhost:8000/api/v1') {
    this.baseUrl = baseUrl.replace(/\/$/, '')
  }

  setToken(token: string | null) {
    this.token = token
  }

  getToken(): string | null {
    return this.token
  }

  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...((init.headers as Record<string, string>) || {}),
    }
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`
    }

    const res = await fetch(`${this.baseUrl}${path}`, {
      ...init,
      headers,
    })

    if (!res.ok) {
      const body = await res.json().catch(() => ({}))
      throw new Error(body?.detail || `API request failed (${res.status})`)
    }
    return res.json() as Promise<T>
  }

  auth = {
    sendOtp: (phone: string, role: 'customer' | 'worker' = 'customer') =>
      this.request<SendOtpResponse>('/auth/send-otp', {
        method: 'POST',
        body: JSON.stringify({ phone, role }),
      }),

    verifyOtp: (phone: string, otp: string, role: 'customer' | 'worker' = 'customer', name?: string) =>
      this.request<AuthTokenResponse>('/auth/verify-otp', {
        method: 'POST',
        body: JSON.stringify({ phone, otp, role, name }),
      }),

    adminLogin: (email: string, password: string) =>
      this.request<AuthTokenResponse>('/auth/admin/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }),
  }

  services = {
    listCategories: () =>
      this.request<Array<{ id: string; name: string; slug: string; icon: string }>>('/services/categories'),
    listServices: (categoryId?: string) =>
      this.request<Array<{ id: string; category_id: string; name: string; base_price: number; price_unit: string; estimated_duration: number }>>(
        categoryId ? `/services?category_id=${encodeURIComponent(categoryId)}` : '/services'
      ),
  }

  bookings = {
    createAddress: (payload: { label: string; line1: string; area: string; pincode: string; latitude?: number; longitude?: number }) =>
      this.request<{ id: string; area: string; city: string }>('/bookings/addresses', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),

    create: (payload: { service_id: string; address_id: string; booking_type: 'instant' | 'scheduled'; problem_description: string; scheduled_at?: string }) =>
      this.request<{ id: string; booking_number: string; status: string; estimated_price: number; matched_worker_ids: string[] }>('/bookings', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),

    get: (bookingId: string) =>
      this.request<{ id: string; booking_number: string; status: string; worker_id: string | null; estimated_price: number; final_price: number | null }>(
        `/bookings/${bookingId}`
      ),

    updateStatus: (bookingId: string, payload: { to_status: string; start_otp?: string; final_price?: number; note?: string }) =>
      this.request<{ id: string; status: string; final_price: number | null }>(`/bookings/${bookingId}/status`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      }),
  }

  workers = {
    toggleAvailability: (isOnline: boolean, latitude?: number, longitude?: number) =>
      this.request<{ worker_id: string; is_online: boolean }>('/workers/availability', {
        method: 'PATCH',
        body: JSON.stringify({ is_online: isOnline, latitude, longitude }),
      }),

    listRequests: () =>
      this.request<Array<{ id: string; booking_id: string; distance_km: number }>>('/workers/requests'),

    acceptBooking: (bookingId: string) =>
      this.request<{ booking_id: string; status: string; worker_id: string }>(`/workers/bookings/${bookingId}/accept`, {
        method: 'POST',
      }),
  }

  payments = {
    initiate: (bookingId: string, method: 'upi' | 'card' | 'netbanking' | 'cash' = 'upi') =>
      this.request<{ order_id: string; provider: string; booking_id: string; amount_inr: number; status: string }>('/payments/initiate', {
        method: 'POST',
        body: JSON.stringify({ booking_id: bookingId, method }),
      }),

    confirmCash: (bookingId: string) =>
      this.request<{ status: string; payment_id: string; commission_amount: number; worker_earning: number }>('/payments/cash-confirm', {
        method: 'POST',
        body: JSON.stringify({ booking_id: bookingId }),
      }),
  }

  integrations = {
    status: () => this.request<Record<string, boolean>>('/integrations/status'),

    estimateRoute: (originArea: string, destArea: string) =>
      this.request<MapsEstimateResponse>('/integrations/maps/estimate', {
        method: 'POST',
        body: JSON.stringify({ origin_area: originArea, dest_area: destArea }),
      }),

    sendMessage: (bookingId: string, content: string) =>
      this.request<BookingRealtimeEvent>(`/integrations/bookings/${bookingId}/messages`, {
        method: 'POST',
        body: JSON.stringify({ content }),
      }),
  }

  connectBookingSocket(bookingId: string, onEvent: (event: BookingRealtimeEvent) => void): () => void {
    const wsUrl = this.baseUrl.replace(/^http/, 'ws') + `/ws/bookings/${encodeURIComponent(bookingId)}`
    if (typeof WebSocket === 'undefined') {
      return () => {}
    }
    const ws = new WebSocket(wsUrl)
    ws.onmessage = (msg) => {
      try {
        const parsed = JSON.parse(msg.data) as BookingRealtimeEvent
        onEvent(parsed)
      } catch {
        // Ignore malformed non-JSON frames
      }
    }
    return () => {
      try {
        ws.close()
      } catch {
        // Ignore close errors
      }
    }
  }
}

export function createKaivoraClient(baseUrl?: string) {
  return new KaivoraApiClient(baseUrl)
}

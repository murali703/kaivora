import { createKaivoraClient } from '@kaivora/api-client'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1'

export const apiClient = createKaivoraClient(API_BASE)

if (typeof window !== 'undefined') {
  const savedToken = window.localStorage.getItem('kaivora_token')
  if (savedToken) {
    apiClient.setToken(savedToken)
  }
}

export function saveAuthSession(token: string, role: string, name: string) {
  apiClient.setToken(token)
  if (typeof window !== 'undefined') {
    window.localStorage.setItem('kaivora_token', token)
    window.localStorage.setItem('kaivora_role', role)
    window.localStorage.setItem('kaivora_name', name)
  }
}

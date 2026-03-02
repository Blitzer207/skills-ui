import type { Platform } from '../../../shared/types.js'

const BASE = '/api'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText)
    throw new Error(`${res.status}: ${text}`)
  }
  return res.json() as Promise<T>
}

export const api = {
  platforms: {
    list: () => request<Platform[]>('/platforms'),
    create: (p: Platform) => request<Platform>('/platforms', { method: 'POST', body: JSON.stringify(p) }),
    delete: (id: string) => request<void>(`/platforms/${id}`, { method: 'DELETE' }),
    testConnection: (id: string) => request<{ ok: boolean }>(`/platforms/${id}/test`),
  },
  skills: {
    list: (platformId: string) => request<any[]>(`/platforms/${platformId}/skills`),
    detail: (platformId: string, name: string) => request<any>(`/platforms/${platformId}/skills/${name}`),
    install: (platformId: string, source: string) =>
      request<void>(`/platforms/${platformId}/skills`, { method: 'POST', body: JSON.stringify({ source }) }),
    remove: (platformId: string, name: string) =>
      request<void>(`/platforms/${platformId}/skills/${name}`, { method: 'DELETE' }),
    updateContent: (platformId: string, name: string, content: string) =>
      request<void>(`/platforms/${platformId}/skills/${name}`, { method: 'PUT', body: JSON.stringify({ content }) }),
  },
  updates: {
    check: (platformId: string) => request<any[]>(`/platforms/${platformId}/check-updates`),
    updateAll: (platformId: string) => `${BASE}/platforms/${platformId}/update-all`, // SSE URL
  },
  market: {
    list: (q?: string) => request<any[]>(`/market/skills${q ? `?q=${encodeURIComponent(q)}` : ''}`),
  },
}

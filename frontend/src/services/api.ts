import axios from 'axios'
import type { HealthResponse, ResearchResponse } from '../types'

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 600_000,
})

export async function getHealth() {
  const response = await api.get<HealthResponse>('/health')
  return response.data
}

export async function submitResearch(query: string, conversationId?: string) {
  const response = await api.post<ResearchResponse>('/research', {
    query,
    ...(conversationId ? { conversation_id: conversationId } : {}),
  })
  return response.data
}
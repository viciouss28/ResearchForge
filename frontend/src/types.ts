export type ConnectionState =
  | 'checking'
  | 'connected'
  | 'disconnected'
  | 'unknown'

export interface HealthResponse {
  status: string
  application: string
  version: string
  connections: {
    redis: 'connected' | 'disconnected'
    postgresql: 'connected' | 'disconnected'
  }
}

export interface ResearchResponse {
  query?: string
  conversation_id: string
  status: string
  decision: string
  report: string
  sources: number
  iteration?: number
  max_iterations?: number
  validation_passed?: boolean
  validation_issues?: string[]
}

export interface ResearchTurn {
  query: string
  result: ResearchResponse
}
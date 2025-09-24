export interface HealthResponse {
  status: string
  timestamp: string
  service: string
  version: string
  uptime?: number
  environment?: string
}

export interface AIHealthResponse {
  status: string
  timestamp: string
  service: string
  version: string
}
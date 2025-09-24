export interface ApiResponse<T = any> {
  data?: T
  message?: string
  error?: string
  timestamp: string
}

export interface PaginationParams {
  page?: number
  limit?: number
}

export interface ChatRequest {
  message: string
  conversationId?: string
  stream?: boolean
}

export interface EmbeddingRequest {
  text: string
  tenantId?: string
  metadata?: Record<string, any>
}
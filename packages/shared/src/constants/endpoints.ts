export const BACKEND_ENDPOINTS = {
  HEALTH: '/health',
  USERS: '/users',
  USER_BY_ID: (id: string) => `/users/${id}`,
} as const

export const AI_ENDPOINTS = {
  HEALTH: '/health-ai',
  CHAT_STREAM: '/chat/stream',
  CHAT: '/chat',
  EMBEDDINGS: '/embeddings',
  EMBEDDINGS_SEARCH: '/embeddings/search',
  MODELS_STATUS: '/models/status',
} as const

export const WEB_ENDPOINTS = {
  HOME: '/',
  USERS: '/users',
  AI: '/ai',
  ANALYTICS: '/analytics',
  SETTINGS: '/settings',
} as const
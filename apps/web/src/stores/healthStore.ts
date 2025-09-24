import { create } from 'zustand'

interface HealthData {
  status: string
  timestamp?: string
  [key: string]: any
}

interface HealthStore {
  backendHealth: HealthData | null
  aiHealth: HealthData | null
  loading: {
    backend: boolean
    ai: boolean
  }
  fetchHealthData: () => Promise<void>
}

export const useHealthStore = create<HealthStore>((set, get) => ({
  backendHealth: null,
  aiHealth: null,
  loading: {
    backend: false,
    ai: false
  },

  fetchHealthData: async () => {
    // Fetch backend health
    set(state => ({ 
      loading: { ...state.loading, backend: true } 
    }))
    
    try {
      const backendResponse = await fetch('/api/backend/health')
      const backendData = await backendResponse.json()
      set({ backendHealth: backendData })
    } catch (error) {
      console.error('Erro ao buscar health do backend:', error)
      set({ backendHealth: { status: 'ERROR', error: error.message } })
    } finally {
      set(state => ({ 
        loading: { ...state.loading, backend: false } 
      }))
    }

    // Fetch AI health
    set(state => ({ 
      loading: { ...state.loading, ai: true } 
    }))
    
    try {
      const aiResponse = await fetch('/api/ai/health-ai')
      const aiData = await aiResponse.json()
      set({ aiHealth: aiData })
    } catch (error) {
      console.error('Erro ao buscar health da AI:', error)
      set({ aiHealth: { status: 'ERROR', error: error.message } })
    } finally {
      set(state => ({ 
        loading: { ...state.loading, ai: false } 
      }))
    }
  }
}))
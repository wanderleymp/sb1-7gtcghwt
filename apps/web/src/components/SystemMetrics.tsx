'use client'

import { Activity, Server, Cpu, Clock } from 'lucide-react'

interface HealthData {
  status: string
  timestamp?: string
  uptime?: number
  environment?: string
  [key: string]: any
}

interface SystemMetricsProps {
  backendHealth: HealthData | null
  aiHealth: HealthData | null
  loading: {
    backend: boolean
    ai: boolean
  }
}

export function SystemMetrics({ backendHealth, aiHealth, loading }: SystemMetricsProps) {
  const getStatusColor = (status: string) => {
    if (status === 'OK' || status === 'AI OK') {
      return 'bg-green-500'
    }
    return 'bg-yellow-500'
  }

  const formatUptime = (uptime?: number) => {
    if (!uptime) return 'N/A'
    
    const hours = Math.floor(uptime / 3600)
    const minutes = Math.floor((uptime % 3600) / 60)
    
    return `${hours}h ${minutes}m`
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Activity className="text-blue-600" size={20} />
          </div>
          <h2 className="text-xl font-semibold text-gray-900">
            Status do Sistema
          </h2>
        </div>
      </div>

      <div className="p-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Backend Status */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 mb-4">
              <Server className="text-green-600" size={20} />
              <h3 className="font-semibold text-gray-900">Backend NestJS</h3>
              <div className={`w-3 h-3 rounded-full ${getStatusColor(backendHealth?.status || '')}`}></div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Status</span>
                <span className="font-medium text-gray-900">
                  {loading.backend ? 'Carregando...' : backendHealth?.status || 'Offline'}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Ambiente</span>
                <span className="font-medium text-gray-900">
                  {backendHealth?.environment || 'N/A'}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 flex items-center">
                  <Cpu size={14} className="mr-1" />
                  Uptime
                </span>
                <span className="font-medium text-gray-900">
                  {formatUptime(backendHealth?.uptime)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 flex items-center">
                  <Clock size={14} className="mr-1" />
                  Última atualização
                </span>
                <span className="text-xs text-gray-500">
                  {backendHealth?.timestamp 
                    ? new Date(backendHealth.timestamp).toLocaleTimeString('pt-BR')
                    : 'N/A'
                  }
                </span>
              </div>
            </div>
          </div>

          {/* AI Service Status */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 mb-4">
              <Activity className="text-blue-600" size={20} />
              <h3 className="font-semibold text-gray-900">AI FastAPI</h3>
              <div className={`w-3 h-3 rounded-full ${getStatusColor(aiHealth?.status || '')}`}></div>
            </div>

            <div className="bg-gray-50 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Status</span>
                <span className="font-medium text-gray-900">
                  {loading.ai ? 'Carregando...' : aiHealth?.status || 'Offline'}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Serviço</span>
                <span className="font-medium text-gray-900">
                  {aiHealth?.service || 'N/A'}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Versão</span>
                <span className="font-medium text-gray-900">
                  {aiHealth?.version || 'N/A'}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 flex items-center">
                  <Clock size={14} className="mr-1" />
                  Última atualização
                </span>
                <span className="text-xs text-gray-500">
                  {aiHealth?.timestamp 
                    ? new Date(aiHealth.timestamp).toLocaleTimeString('pt-BR')
                    : 'N/A'
                  }
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* JSON Debug Info - Collapsible */}
        <details className="mt-6">
          <summary className="cursor-pointer text-sm text-gray-600 hover:text-gray-800 font-medium">
            Ver dados completos do sistema (JSON)
          </summary>
          <div className="mt-4 grid md:grid-cols-2 gap-4">
            <div className="bg-gray-900 rounded-lg p-4">
              <h4 className="text-green-400 text-sm font-medium mb-2">Backend Response:</h4>
              <pre className="text-green-300 text-xs overflow-auto max-h-40">
                {JSON.stringify(backendHealth, null, 2)}
              </pre>
            </div>
            <div className="bg-gray-900 rounded-lg p-4">
              <h4 className="text-blue-400 text-sm font-medium mb-2">AI Service Response:</h4>
              <pre className="text-blue-300 text-xs overflow-auto max-h-40">
                {JSON.stringify(aiHealth, null, 2)}
              </pre>
            </div>
          </div>
        </details>
      </div>
    </div>
  )
}
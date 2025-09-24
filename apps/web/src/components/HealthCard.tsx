'use client'

import { Server, Zap, Clock, CheckCircle, AlertCircle } from 'lucide-react'

interface HealthData {
  status: string
  timestamp?: string
  [key: string]: any
}

interface HealthCardProps {
  title: string
  data: HealthData | null
  loading: boolean
  type: 'backend' | 'ai'
}

export function HealthCard({ title, data, loading, type }: HealthCardProps) {
  const Icon = type === 'backend' ? Server : Zap
  const isHealthy = data?.status === 'OK' || data?.status === 'AI OK'
  
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className={`p-3 rounded-xl ${
              type === 'backend' 
                ? 'bg-green-50 text-green-600' 
                : 'bg-blue-50 text-blue-600'
            }`}>
              <Icon size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
              <p className="text-sm text-gray-500">Monitoramento em tempo real</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            {loading ? (
              <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
            ) : isHealthy ? (
              <CheckCircle className="text-green-500" size={20} />
            ) : (
              <AlertCircle className="text-red-500" size={20} />
            )}
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
              loading ? 'bg-yellow-100 text-yellow-800' :
              isHealthy ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {loading ? 'Verificando...' : data?.status || 'Offline'}
            </span>
          </div>
        </div>

        {loading ? (
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-20 bg-gray-200 rounded"></div>
          </div>
        ) : data ? (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
              <Clock size={16} />
              <span className="font-medium">Última verificação:</span>
              <span>
                {data.timestamp 
                  ? new Date(data.timestamp).toLocaleString('pt-BR')
                  : 'Não disponível'
                }
              </span>
            </div>
            
            {/* Service Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500 mb-1">Serviço</p>
                <p className="text-sm font-semibold text-gray-900">
                  {data.service || (type === 'backend' ? 'NestJS API' : 'FastAPI IA')}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-500 mb-1">Versão</p>
                <p className="text-sm font-semibold text-gray-900">
                  {data.version || '1.0.0'}
                </p>
              </div>
            </div>

            {/* Raw JSON Data - Collapsible */}
            <details className="mt-4">
              <summary className="cursor-pointer text-sm text-gray-600 hover:text-gray-800 font-medium mb-2">
                Ver dados técnicos detalhados
              </summary>
              <div className="mt-2 p-4 bg-gray-900 rounded-lg border">
                <pre className="text-xs text-green-400 overflow-auto max-h-32 font-mono">
                  {JSON.stringify(data, null, 2)}
                </pre>
              </div>
            </details>
          </div>
        ) : (
          <div className="text-center py-8">
            <AlertCircle className="mx-auto text-gray-400 mb-3" size={32} />
            <p className="text-sm text-gray-500">Nenhum dado disponível</p>
            <p className="text-xs text-gray-400 mt-1">Verifique se o serviço está rodando</p>
          </div>
        )}
      </div>
    </div>
  )
}
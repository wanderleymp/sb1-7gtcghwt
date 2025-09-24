'use client'

import { useEffect, useState } from 'react'
import { Header } from '../components/layout/Header'
import { Sidebar } from '../components/layout/Sidebar'
import { HealthCard } from '../components/HealthCard'
import { SystemMetrics } from '../components/SystemMetrics'
import { useHealthStore } from '../stores/healthStore'
import { Activity, Zap, Database, Users } from 'lucide-react'

export default function HomePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const { backendHealth, aiHealth, fetchHealthData, loading } = useHealthStore()

  useEffect(() => {
    fetchHealthData()
    
    // Atualiza dados a cada 30 segundos
    const interval = setInterval(fetchHealthData, 30000)
    return () => clearInterval(interval)
  }, [fetchHealthData])

  const systemStats = [
    { 
      label: 'Total de Usuários', 
      value: '2,847', 
      icon: Users, 
      change: '+12%',
      color: 'text-blue-600 bg-blue-50' 
    },
    { 
      label: 'Requisições/min', 
      value: '1,234', 
      icon: Activity, 
      change: '+8%',
      color: 'text-green-600 bg-green-50' 
    },
    { 
      label: 'IA Processos', 
      value: '156', 
      icon: Zap, 
      change: '+24%',
      color: 'text-purple-600 bg-purple-50' 
    },
    { 
      label: 'DB Connections', 
      value: '42', 
      icon: Database, 
      change: '+2%',
      color: 'text-orange-600 bg-orange-50' 
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} />
        
        <main className={`flex-1 transition-all duration-300 ${
          sidebarOpen ? 'ml-64' : 'ml-16'
        }`}>
          <div className="p-8">
            {/* Hero Section */}
            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">O</span>
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-2">
                    Bem-vindo ao OneMage
                  </h1>
                  <p className="text-xl text-gray-600">
                    Plataforma SaaS moderna com recursos de IA integrados
                  </p>
                </div>
              </div>
            </div>

            {/* System Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {systemStats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-all duration-200">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-xl ${stat.color}`}>
                        <Icon size={24} />
                      </div>
                      <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                        {stat.change}
                      </span>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900 mb-1">
                        {stat.value}
                      </p>
                      <p className="text-sm text-gray-600">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Health Check Cards */}
            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              <HealthCard
                title="Backend API Health"
                data={backendHealth}
                loading={loading.backend}
                type="backend"
              />
              <HealthCard
                title="AI Service Health"
                data={aiHealth}
                loading={loading.ai}
                type="ai"
              />
            </div>

            {/* System Metrics */}
            <SystemMetrics 
              backendHealth={backendHealth}
              aiHealth={aiHealth}
              loading={loading}
            />
          </div>
        </main>
      </div>
    </div>
  )
}
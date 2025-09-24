'use client'

import { Activity, Users, Bot, BarChart3, Settings, Database, Code, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface SidebarProps {
  isOpen: boolean
}

const navigation = [
  { name: 'Dashboard', href: '/', icon: Activity },
  { name: 'Usuários', href: '/users', icon: Users },
  { name: 'IA & Chat', href: '/ai', icon: Bot },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Database', href: '/database', icon: Database },
  { name: 'API', href: '/api', icon: Code },
  { name: 'Chat Support', href: '/chat', icon: MessageSquare },
  { name: 'Configurações', href: '/settings', icon: Settings },
]

export function Sidebar({ isOpen }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white/90 backdrop-blur-md border-r border-gray-200 transition-all duration-300 z-40 ${
      isOpen ? 'w-64' : 'w-16'
    }`}>
      <nav className="p-4">
        <div className={`mb-6 ${!isOpen && 'hidden'}`}>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Menu Principal
          </p>
        </div>

        <ul className="space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon
            
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex items-center space-x-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border border-blue-200 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                  title={!isOpen ? item.name : undefined}
                >
                  <Icon size={20} className={`${
                    isActive ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-700'
                  }`} />
                  {isOpen && <span>{item.name}</span>}
                </Link>
              </li>
            )
          })}
        </ul>

        {isOpen && (
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-100">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                🚀 Upgrade Pro
              </h3>
              <p className="text-xs text-gray-600 mb-3">
                Desbloquei recursos avançados de IA e analytics.
              </p>
              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-medium py-2 rounded-lg hover:shadow-md transition-all duration-200">
                Upgrade Agora
              </button>
            </div>
          </div>
        )}
      </nav>
    </aside>
  )
}
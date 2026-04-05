import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import './index.css'

import { Sidebar } from './components/Sidebar'
import { Header } from './components/Header'
import { StatsCards, NetworkStats } from './components/StatsCards'
import { RevenueChart } from './components/RevenueChart'
import { LoginPage } from './components/LoginPage'
import { useSidebarStore, useThemeStore, useNotificationStore } from './store'
import { useAuthStore } from './store/useAuthStore'
import { cn } from './utils'

// Dashboard Page Component
function Dashboard() {
  const { isDark } = useThemeStore()
  const { addNotification } = useNotificationStore()

  React.useEffect(() => {
    // Simular notificações iniciais
    setTimeout(() => {
      addNotification({
        title: 'Bem-vindo ao Unique Platform',
        message: 'Sistema inicializado com sucesso. Todos os serviços estão operacionais.',
        type: 'success',
      })
    }, 1000)
  }, [])

  return (
    <div className="min-h-screen pb-8">
      {/* Stats Cards */}
      <StatsCards />

      {/* Network Stats */}
      <div className="mt-6">
        <NetworkStats />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <RevenueChart />
        
        {/* Recent Activity Card */}
        <div className="p-6 rounded-2xl glass dark:glass-dark">
          <h3 className="text-lg font-bold text-dark-900 dark:text-white mb-4">
            Atividade Recente
          </h3>
          <div className="space-y-4">
            {[
              { action: 'Novo cliente cadastrado', time: '2 min atrás', type: 'success' },
              { action: 'Pagamento recebido', time: '5 min atrás', type: 'info' },
              { action: 'Ticket aberto #1234', time: '12 min atrás', type: 'warning' },
              { action: 'Backup concluído', time: '1 hora atrás', type: 'success' },
              { action: 'Alerta de rede resolvido', time: '2 horas atrás', type: 'info' },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 rounded-xl bg-dark-50 dark:bg-dark-800/50 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors cursor-pointer"
              >
                <div className={`w-2 h-2 rounded-full ${
                  item.type === 'success' ? 'bg-green-500' :
                  item.type === 'warning' ? 'bg-yellow-500' :
                  'bg-blue-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-dark-900 dark:text-white">
                    {item.action}
                  </p>
                  <p className="text-xs text-dark-500 dark:text-dark-400">
                    {item.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6">
        <div className="p-6 rounded-2xl gradient-primary text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">Acesso Rápido</h3>
              <p className="text-white/80">
                Acesse rapidamente as funcionalidades mais utilizadas do sistema
              </p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-xl font-medium transition-colors backdrop-blur-sm">
                Novo Cliente
              </button>
              <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-xl font-medium transition-colors backdrop-blur-sm">
                Abrir OS
              </button>
              <button className="px-4 py-2 bg-white hover:bg-white/90 text-primary-600 rounded-xl font-semibold transition-colors shadow-lg">
                Ver Relatório
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Main App Layout
function AppLayout({ children }: { children: React.ReactNode }) {
  const { isOpen, toggle } = useSidebarStore()
  const { isDark } = useThemeStore()
  const { isCollapsed } = useSidebarStore()

  return (
    <div className={cn(
      'min-h-screen bg-gradient-to-br from-dark-50 via-dark-100 to-dark-200 dark:from-dark-950 dark:via-dark-900 dark:to-dark-950',
      isDark && 'dark'
    )}>
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute -bottom-40 right-1/3 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      <Sidebar />
      
      <main
        className={cn(
          'transition-all duration-300 min-h-screen',
          'lg:ml-[280px]',
          isCollapsed && 'lg:ml-[80px]'
        )}
      >
        <Header title="Dashboard" onMenuClick={toggle} />
        <div className="p-4 sm:p-6 lg:p-8 relative z-10">
          {children}
        </div>
      </main>
    </div>
  )
}

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  
  return <AppLayout>{children}</AppLayout>
}

// Main App Component
function App() {
  return (
    <BrowserRouter>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/clientes" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/rede" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/financeiro" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/suporte" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/estoque" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/compras" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/chat" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/mapa" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/frota" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/relatorios" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/mvno" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/configuracoes" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

import { motion } from 'framer-motion'
import { Bell, Search, Menu, Moon, Sun } from 'lucide-react'
import { useThemeStore, useNotificationStore } from '@/store'
import { Avatar, Button } from './ui'
import { cn } from '@/utils'

interface HeaderProps {
  title?: string
  onMenuClick?: () => void
}

export function Header({ title = 'Dashboard', onMenuClick }: HeaderProps) {
  const { isDark, toggleTheme } = useThemeStore()
  const { notifications, unreadCount } = useNotificationStore()

  return (
    <header className={cn(
      'sticky top-0 z-30 h-20',
      'bg-white/80 dark:bg-dark-900/80 backdrop-blur-xl',
      'border-b border-dark-200/50 dark:border-dark-800/50'
    )}>
      <div className="h-full px-4 sm:px-6 lg:px-8">
        <div className="h-full flex items-center justify-between gap-4">
          {/* Left section */}
          <div className="flex items-center gap-4">
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={onMenuClick}
            >
              <Menu size={20} />
            </Button>

            {/* Page title */}
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold text-gradient hidden sm:block"
            >
              {title}
            </motion.h1>
          </div>

          {/* Center section - Search */}
          <div className="flex-1 max-w-xl hidden md:block">
            <div className="relative group">
              <Search 
                size={18} 
                className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400 group-focus-within:text-primary-500 transition-colors" 
              />
              <input
                type="text"
                placeholder="Buscar clientes, serviços, pedidos..."
                className={cn(
                  'w-full pl-12 pr-4 py-2.5 rounded-xl',
                  'bg-dark-100 dark:bg-dark-800',
                  'border border-transparent focus:border-primary-500',
                  'text-dark-900 dark:text-white',
                  'placeholder:text-dark-400',
                  'focus:outline-none focus:ring-2 focus:ring-primary-500/20',
                  'transition-all duration-200'
                )}
              />
            </div>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Theme toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="hidden sm:flex"
            >
              {isDark ? (
                <Sun size={20} className="text-yellow-500" />
              ) : (
                <Moon size={20} className="text-dark-600" />
              )}
            </Button>

            {/* Notifications */}
            <div className="relative">
              <Button variant="ghost" size="sm" className="relative">
                <Bell size={20} />
                {unreadCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center"
                  >
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </motion.span>
                )}
              </Button>

              {/* Notifications dropdown */}
              {notifications.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="absolute right-0 mt-2 w-80 rounded-2xl shadow-2xl overflow-hidden glass-dark"
                >
                  <div className="p-4 border-b border-white/10">
                    <h3 className="font-semibold text-white">Notificações</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.slice(0, 5).map((notification) => (
                      <div
                        key={notification.id}
                        className={cn(
                          'p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer',
                          !notification.read && 'bg-primary-500/10'
                        )}
                      >
                        <div className="flex items-start gap-3">
                          <div className={cn(
                            'w-2 h-2 rounded-full mt-2',
                            notification.type === 'success' && 'bg-green-500',
                            notification.type === 'error' && 'bg-red-500',
                            notification.type === 'warning' && 'bg-yellow-500',
                            notification.type === 'info' && 'bg-primary-500'
                          )} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white">{notification.title}</p>
                            <p className="text-xs text-dark-400 mt-1">{notification.message}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* User avatar */}
            <Avatar name="Admin User" size="md" className="ring-2 ring-primary-500/20" />
          </div>
        </div>
      </div>
    </header>
  )
}

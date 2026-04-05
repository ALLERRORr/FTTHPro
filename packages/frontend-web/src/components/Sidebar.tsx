import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, 
  Users, 
  Network, 
  CreditCard, 
  Headphones, 
  Package, 
  ShoppingCart,
  MessageSquare,
  MapPin,
  Truck,
  FileText,
  Phone,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
  Search,
  Home,
  Wrench,
  BarChart3
} from 'lucide-react'
import { cn } from '@/utils'
import { useSidebarStore, useThemeStore, useNotificationStore } from '@/store'
import { Avatar, Badge } from './ui'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/', active: true },
  { icon: Users, label: 'Clientes', href: '/clientes' },
  { icon: Network, label: 'Rede', href: '/rede', badge: '3' },
  { icon: CreditCard, label: 'Financeiro', href: '/financeiro' },
  { icon: Headphones, label: 'Suporte', href: '/suporte', badge: '12' },
  { icon: Package, label: 'Estoque', href: '/estoque' },
  { icon: ShoppingCart, label: 'Compras', href: '/compras' },
  { icon: MessageSquare, label: 'Chat', href: '/chat' },
  { icon: MapPin, label: 'Mapa de Rede', href: '/mapa' },
  { icon: Truck, label: 'Frota', href: '/frota' },
  { icon: FileText, label: 'Relatórios', href: '/relatorios' },
  { icon: Phone, label: 'MVNO', href: '/mvno' },
]

const bottomMenuItems = [
  { icon: Settings, label: 'Configurações', href: '/configuracoes' },
  { icon: LogOut, label: 'Sair', href: '/logout', danger: true },
]

export function Sidebar() {
  const { isOpen, isCollapsed, toggle, collapse, expand } = useSidebarStore()
  const { isDark, toggleTheme } = useThemeStore()
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  return (
    <>
      {/* Overlay para mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={toggle}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: isCollapsed ? 80 : isOpen ? 280 : 0,
          x: isOpen ? 0 : -280,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className={cn(
          'fixed left-0 top-0 h-full z-50',
          'bg-white/80 dark:bg-dark-900/80 backdrop-blur-xl',
          'border-r border-dark-200/50 dark:border-dark-800/50',
          'flex flex-col',
          'lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className={cn(
          'h-20 flex items-center px-6 border-b border-dark-200/50 dark:border-dark-800/50',
          isCollapsed && 'justify-center px-4'
        )}>
          <motion.div
            className="flex items-center gap-3"
            animate={{ justifyContent: isCollapsed ? 'center' : 'flex-start' }}
          >
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-primary-500/30">
              <span className="text-white font-bold text-xl">U</span>
            </div>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col"
              >
                <span className="text-xl font-bold text-gradient">Unique</span>
                <span className="text-xs text-dark-500 dark:text-dark-400">Platform</span>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Toggle button */}
        <button
          onClick={() => isCollapsed ? expand() : collapse()}
          className="hidden lg:flex absolute -right-3 top-24 w-6 h-6 rounded-full bg-primary-500 text-white items-center justify-center shadow-lg hover:bg-primary-600 transition-colors"
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        {/* Menu items */}
        <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
          {menuItems.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              onMouseEnter={() => setHoveredItem(item.label)}
              onMouseLeave={() => setHoveredItem(null)}
              className={cn(
                'flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative',
                item.active
                  ? 'bg-primary-500/10 text-primary-600 dark:text-primary-400'
                  : 'text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800'
              )}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Background glow effect */}
              {item.active && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 bg-primary-500/10 rounded-xl"
                  initial={false}
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                />
              )}
              
              <item.icon 
                size={20} 
                className={cn(
                  'relative z-10',
                  item.active ? 'text-primary-500' : 'text-dark-400 group-hover:text-dark-600 dark:group-hover:text-dark-300'
                )}
              />
              
              {!isCollapsed && (
                <>
                  <span className="relative z-10 font-medium flex-1">{item.label}</span>
                  {item.badge && (
                    <Badge variant={item.label === 'Suporte' ? 'error' : 'info'} className="relative z-10">
                      {item.badge}
                    </Badge>
                  )}
                </>
              )}

              {/* Tooltip when collapsed */}
              {isCollapsed && hoveredItem === item.label && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="absolute left-full ml-2 px-3 py-1.5 bg-dark-900 text-white text-sm rounded-lg whitespace-nowrap z-50 shadow-xl"
                >
                  {item.label}
                  {item.badge && (
                    <span className="ml-2 px-1.5 py-0.5 bg-primary-500 rounded text-xs">{item.badge}</span>
                  )}
                </motion.div>
              )}
            </motion.a>
          ))}
        </nav>

        {/* Bottom menu */}
        <div className="p-3 border-t border-dark-200/50 dark:border-dark-800/50 space-y-1">
          {/* Theme toggle */}
          {!isCollapsed && (
            <div className="flex items-center justify-between px-3 py-3 mb-2">
              <span className="text-sm text-dark-500 dark:text-dark-400">Tema</span>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700 transition-colors"
              >
                {isDark ? <Sun size={18} className="text-yellow-500" /> : <Moon size={18} className="text-dark-600" />}
              </button>
            </div>
          )}

          {bottomMenuItems.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group',
                item.danger 
                  ? 'text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20' 
                  : 'text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800'
              )}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <item.icon size={20} />
              {!isCollapsed && <span className="font-medium">{item.label}</span>}
            </motion.a>
          ))}
        </div>

        {/* User info */}
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 border-t border-dark-200/50 dark:border-dark-800/50"
          >
            <div className="flex items-center gap-3">
              <Avatar name="Admin User" size="md" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-dark-900 dark:text-white truncate">
                  Admin User
                </p>
                <p className="text-xs text-dark-500 dark:text-dark-400 truncate">
                  admin@unique.com.br
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </motion.aside>
    </>
  )
}

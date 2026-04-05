import { motion } from 'framer-motion'
import { 
  Users, 
  DollarSign, 
  Wifi, 
  Ticket, 
  ArrowUpRight, 
  ArrowDownRight,
  Activity,
  Server,
  Signal,
  Clock
} from 'lucide-react'
import { Card, Badge } from './ui'
import { formatCurrency } from '@/utils'

const statsData = [
  {
    title: 'Total de Clientes',
    value: '2,847',
    change: '+12.5%',
    trend: 'up',
    icon: Users,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Receita Mensal',
    value: formatCurrency(284750),
    change: '+8.2%',
    trend: 'up',
    icon: DollarSign,
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Online Agora',
    value: '2,234',
    change: '-2.1%',
    trend: 'down',
    icon: Wifi,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Tickets Abertos',
    value: '47',
    change: '-18.3%',
    trend: 'up',
    icon: Ticket,
    color: 'from-orange-500 to-red-500',
  },
]

const networkStats = [
  { label: 'UP Time', value: '99.98%', icon: Activity, color: 'text-green-500' },
  { label: 'Latência Média', value: '12ms', icon: Clock, color: 'text-blue-500' },
  { label: 'Servidores', value: '24/24', icon: Server, color: 'text-purple-500' },
  { label: 'Sinal Médio', value: '-65dBm', icon: Signal, color: 'text-cyan-500' },
]

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {statsData.map((stat, index) => (
        <motion.div
          key={stat.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card hover className="p-6 relative overflow-hidden group">
            {/* Background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <stat.icon size={24} className="text-white" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
                }`}>
                  {stat.trend === 'up' ? (
                    <ArrowUpRight size={16} />
                  ) : (
                    <ArrowDownRight size={16} />
                  )}
                  {stat.change}
                </div>
              </div>
              
              <h3 className="text-dark-500 dark:text-dark-400 text-sm font-medium mb-1">
                {stat.title}
              </h3>
              <p className="text-3xl font-bold text-dark-900 dark:text-white">
                {stat.value}
              </p>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}

export function NetworkStats() {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-dark-900 dark:text-white">
          Status da Rede
        </h2>
        <Badge variant="success">Operacional</Badge>
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {networkStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="text-center p-4 rounded-xl bg-dark-50 dark:bg-dark-800/50"
          >
            <stat.icon size={20} className={`mx-auto mb-2 ${stat.color}`} />
            <p className="text-2xl font-bold text-dark-900 dark:text-white">
              {stat.value}
            </p>
            <p className="text-xs text-dark-500 dark:text-dark-400 mt-1">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </Card>
  )
}

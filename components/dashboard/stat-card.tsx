import { TrendingUp, TrendingDown } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

interface StatCardProps {
  title: string
  value: string | number
  change?: number
  icon?: React.ReactNode
  href?: string
  gradient?: string
}

export function StatCard({ title, value, change, icon, href, gradient = 'from-blue-600/10 to-purple-600/10' }: StatCardProps) {
  const content = (
    <motion.div 
      className={`premium-card-gradient p-6 group cursor-pointer relative overflow-hidden`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-50 transition-opacity duration-300 -z-10`}></div>
      
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">{title}</h3>
        </div>
        {icon && <div className="text-3xl opacity-80 group-hover:opacity-100 transition-opacity">{icon}</div>}
      </div>
      <div className="space-y-3">
        <p className="text-4xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text">{value}</p>
        {change !== undefined && (
          <motion.p 
            className={`text-xs font-medium flex items-center gap-1.5 ${change >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}
            initial={{ opacity: 0.7 }}
            whileHover={{ opacity: 1 }}
          >
            {change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span>{change > 0 ? '+' : ''}{change}%</span>
            <span className="text-muted-foreground">from last month</span>
          </motion.p>
        )}
      </div>
    </motion.div>
  )

  if (href) {
    return <Link href={href}>{content}</Link>
  }

  return content
}

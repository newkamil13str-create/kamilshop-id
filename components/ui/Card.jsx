import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

export function Card({ 
  children, 
  className, 
  hoverEffect = true,
  ...props 
}) {
  return (
    <motion.div 
      initial={false}
      whileHover={hoverEffect ? { y: -4, scale: 1.02 } : false}
      transition={{ type: "spring", stiffness: 300 }}
      className={cn(
        "bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}
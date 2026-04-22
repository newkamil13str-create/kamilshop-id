import { cn } from '@/lib/utils'

export function Button({ 
  children, 
  className, 
  variant = 'default',
  size = 'default',
  ...props 
}) {
  const base = "inline-flex items-center justify-center rounded-2xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
  
  const variants = {
    default: "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5",
    outline: "border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white",
    ghost: "hover:bg-white/20 backdrop-blur-sm",
    destructive: "bg-red-600 hover:bg-red-700 text-white"
  }

  const sizes = {
    default: "h-12 px-6 py-3 text-lg",
    sm: "h-10 px-4 text-sm",
    lg: "h-14 px-8 text-xl"
  }

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}
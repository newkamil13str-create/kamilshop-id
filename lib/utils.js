import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatCredits(credits) {
  return credits?.toLocaleString() || '0'
}

export function getPlanColor(plan) {
  const colors = {
    vip: 'from-emerald-500 to-teal-500',
    high: 'from-purple-500 to-indigo-500',
    medium: 'from-blue-500 to-cyan-500',
    standar: 'from-gray-400 to-gray-500'
  }
  return colors[plan] || colors.standar
}
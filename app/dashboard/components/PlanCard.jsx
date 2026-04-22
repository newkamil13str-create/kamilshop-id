'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function PlanCard({ plan, isActive, onUpgrade }) {
  const plans = {
    standar: { price: 'FREE', credits: '1K', color: 'gray' },
    medium: { price: 'Rp50K', credits: '5K', color: 'blue' },
    high: { price: 'Rp150K', credits: '10K', color: 'purple' },
    vip: { price: 'Rp500K', credits: '50K+', color: 'emerald' }
  }

  const data = plans[plan]

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className={`relative p-8 rounded-3xl border-4 transition-all duration-500 ${
        isActive 
          ? 'border-emerald-400 bg-emerald-50 shadow-2xl' 
          : 'border-gray-200 hover:border-indigo-300 hover:shadow-xl'
      }`}
    >
      {isActive && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-emerald-500 text-white px-4 py-1 rounded-xl text-sm font-bold">
          CURRENT PLAN
        </div>
      )}
      
      <div className="text-center">
        <div className={`w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-r from-${data.color}-500 to-${data.color}-600 flex items-center justify-center`}>
          <span className="text-2xl font-bold text-white">⭐</span>
        </div>
        
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.toUpperCase()}</h3>
        <div className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">
          {data.price}
        </div>
        
        <div className="space-y-3 mb-8">
          <div className="flex items-center justify-center gap-2 text-lg font-semibold text-gray-800">
            <span>💎</span>
            <span>{data.credits} Credits</span>
          </div>
          {plan === 'vip' && (
            <div className="flex items-center justify-center gap-2 text-sm text-emerald-700 bg-emerald-100 px-4 py-2 rounded-xl">
              ✅ Unlimited Text + Premium Images
            </div>
          )}
        </div>
        
        {isActive ? (
          <div className="text-lg font-semibold text-emerald-700 bg-emerald-100 px-6 py-4 rounded-2xl">
            ✅ Active Plan
          </div>
        ) : (
          <button
            onClick={onUpgrade}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-2xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 text-lg"
          >
            🚀 Upgrade {plan.toUpperCase()}
          </button>
        )}
      </div>
    </motion.div>
  )
}
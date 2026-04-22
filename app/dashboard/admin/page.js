'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-hot-toast'
import { collection, getDocs, doc, updateDoc, query, where, orderBy } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { useSession } from 'next-auth/react'

export default function AdminDashboard() {
  const { data: session } = useSession()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterPlan, setFilterPlan] = useState('all')

  useEffect(() => {
    if (session?.user?.role !== 'admin') {
      window.location.href = '/auth/signin'
      return
    }
    fetchUsers()
  }, [session])

  const fetchUsers = async () => {
    try {
      const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'))
      const snapshot = await getDocs(q)
      const usersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setUsers(usersData)
    } catch (error) {
      toast.error('Error loading users')
    } finally {
      setLoading(false)
    }
  }

  const updatePlan = async (userId, plan) => {
    try {
      const credits = plan === 'vip' ? 50000 : plan === 'high' ? 10000 : plan === 'medium' ? 5000 : 1000
      await updateDoc(doc(db, 'users', userId), { plan, credits })
      toast.success(`User upgraded to ${plan.toUpperCase()}`)
      fetchUsers()
    } catch (error) {
      toast.error('Update failed')
    }
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name?.toLowerCase().includes(search.toLowerCase()) ||
                         user.email.toLowerCase().includes(search.toLowerCase())
    const matchesPlan = filterPlan === 'all' || user.plan === filterPlan
    return matchesSearch && matchesPlan
  })

  if (loading) return <div>Loading...</div>

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-8">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-gray-600 mt-2">Total Users: {users.length}</p>
            </div>
            <button 
              onClick={fetchUsers}
              className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700"
            >
              🔄 Refresh
            </button>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                placeholder="Search users..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
              />
              <select 
                value={filterPlan}
                onChange={e => setFilterPlan(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Plans</option>
                <option value="standar">Standar</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="vip">VIP</option>
              </select>
            </div>
          </div>

          {/* Users Table */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-indigo-50 to-purple-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">User</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Plan</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Credits</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Created</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(user => (
                    <tr key={user.id} className="border-t hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                          <div className="font-semibold text-gray-900">{user.name}</div>
                          <div className="text-sm text-gray-500">{user.email}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          user.plan === 'vip' ? 'bg-emerald-100 text-emerald-800' :
                          user.plan === 'high' ? 'bg-purple-100 text-purple-800' :
                          user.plan === 'medium' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {user.plan.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-mono font-bold text-indigo-600">
                        {user.credits?.toLocaleString() || 0}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <select 
                            onChange={e => updatePlan(user.id, e.target.value)}
                            className="px-3 py-1 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500"
                          >
                            <option value="standar">Standar</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                            <option value="vip">VIP</option>
                          </select>
                          <button 
                            onClick={() => navigator.clipboard.writeText(user.apikey || 'No key')}
                            className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm"
                          >
                            📋
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
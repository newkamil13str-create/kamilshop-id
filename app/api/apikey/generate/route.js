import { getServerSession } from 'next-auth'
import { authOptions } from '../../auth/[...nextauth]/route'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { email } = session.user
    const userRef = doc(db, 'users', email)
    const userSnap = await getDoc(userRef)

    if (!userSnap.exists()) {
      return Response.json({ error: 'User not found' }, { status: 404 })
    }

    const userData = userSnap.data()
    if (userData.apikey) {
      return Response.json({ 
        apikey: userData.apikey,
        plan: userData.plan,
        credits: userData.credits 
      })
    }

    // Generate new API key
    const newKey = `KAMIL_${Math.random().toString(36).substr(2, 16).toUpperCase()}_${Date.now()}`
    
    await updateDoc(userRef, {
      apikey: newKey,
      credits: userData.plan === 'vip' ? 50000 : 
               userData.plan === 'high' ? 10000 :
               userData.plan === 'medium' ? 5000 : 1000
    })

    return Response.json({ 
      apikey: newKey,
      plan: userData.plan,
      credits: userData.credits,
      message: 'API Key generated successfully!'
    })

  } catch (error) {
    console.error('Generate API key error:', error)
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}
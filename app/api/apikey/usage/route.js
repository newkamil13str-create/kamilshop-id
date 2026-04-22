import { getServerSession } from 'next-auth'
import { authOptions } from '../../auth/[...nextauth]/route'
import { doc, updateDoc, getDoc } from 'firebase/firestore'
import { db } from '@/lib/firebase'

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return Response.json({ error: 'Unauthorized' }, { status: 401 })

    const { tokens = 0, images = 0 } = await req.json()
    const userRef = doc(db, 'users', session.user.email)
    
    const userSnap = await getDoc(userRef)
    const userData = userSnap.data()
    
    const cost = (tokens / 100) + (images * 5)
    const newCredits = Math.max(0, (userData.credits || 0) - cost)
    
    await updateDoc(userRef, {
      credits: newCredits,
      'usage.totalRequests': (userData.usage?.totalRequests || 0) + 1,
      'usage.totalTokens': (userData.usage?.totalTokens || 0) + tokens,
      'usage.imagesGenerated': (userData.usage?.imagesGenerated || 0) + images,
      lastUsage: new Date().toISOString()
    })

    return Response.json({ 
      success: true, 
      remainingCredits: newCredits,
      cost 
    })
  } catch (error) {
    return Response.json({ error: 'Server error' }, { status: 500 })
  }
}
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "kamil-shop-365e9.firebaseapp.com",
  projectId: "kamil-shop-365e9",
  storageBucket: "kamil-shop-365e9.appspot.com",
  messagingSenderId: "37531275596",
  appId: "1:37531275596:web:52dfffaf81ab731384ffe9"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)
export default app
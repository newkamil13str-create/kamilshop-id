'use client';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (status === 'authenticated') {
      fetchUserData();
    }
  }, [status]);

  const fetchUserData = async () => {
    if (!session?.user?.email) return;
    
    try {
      const userRef = doc(db, 'users', session.user.email);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        setUserData({ id: userSnap.id, ...userSnap.data() });
      }
    } catch (error) {
      toast.error('Error loading data');
    } finally {
      setLoading(false);
    }
  };

  const generateAPIKey = async () => {
    if (generating) return;
    
    setGenerating(true);
    try {
      const newKey = `kamil_${Math.random().toString(36).substr(2, 16).toUpperCase()}`;
      
      const userRef = doc(db, 'users', session.user.email);
      await updateDoc(userRef, {
        apikey: newKey,
        credits: userData.plan === 'vip' ? 50000 : 
                 userData.plan === 'high' ? 10000 :
                 userData.plan === 'medium' ? 5000 : 1000
      });
      
      setUserData({ ...userData, apikey: newKey });
      toast.success('API Key generated successfully!');
      
      // Copy to clipboard
      navigator.clipboard.writeText(newKey);
    } catch (error) {
      toast.error('Error generating API key');
    } finally {
      setGenerating(false);
    }
  };

  const upgradePlan = () => {
    toast(
      <div className="text-sm">
        <p>📞 Hubungi Admin untuk Upgrade Plan:</p>
        <p>📱 WA: <a href="https://wa.me/628211296530" className="font-bold text-green-600">+62 821-1296-530</a></p>
        <p>✉️ Email: <a href="mailto:cs@kamilshop.my.id" className="font-bold text-blue-600">cs@kamilshop.my.id</a></p>
      </div>,
      { duration: 8000 }
    );
  };

  if (status === 'loading' || loading) return <LoadingSpinner />;

  if (!session) {
    router.push('/auth/signin');
    return null;
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            KamilShop AI Platform
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Generate your own AI API Key with premium features
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* User Info Card */}
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50"
          >
            <div className="text-center mb-8">
              <img 
                src={session.user.image} 
                className="w-24 h-24 mx-auto rounded-full shadow-lg border-4 border-indigo-200"
                alt="Profile"
              />
              <h2 className="text-2xl font-bold mt-4 text-gray-800">{session.user.name}</h2>
              <p className="text-indigo-600 font-semibold text-lg">{userData?.plan?.toUpperCase()}</p>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-2xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600 font-medium">Credits</span>
                  <span className="text-2xl font-bold text-indigo-600">
                    {userData?.credits?.toLocaleString() || 0}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min((userData?.credits || 0) / (userData?.plan === 'vip' ? 50000 : 10000) * 100, 100)}%` }}
                  />
                </div>
              </div>

              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-2xl">
                <h3 className="font-bold text-lg mb-3 text-emerald-800">Plan Features</h3>
                <ul className="space-y-2 text-sm">
                  {userData?.plan === 'vip' && (
                    <>
                      <li className="flex items-center text-emerald-700">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"/>✅ Unlimited Text Length
                      </li>
                      <li className="flex items-center text-emerald-700">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"/>✅ Premium Image Quality
                      </li>
                      <li className="flex items-center text-emerald-700">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"/>✅ Priority Support
                      </li>
                    </>
                  )}
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"/>🔑 API Key Access
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* API Key Card */}
          <motion.div 
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50"
          >
            <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Your API Key
            </h3>
            
            {userData?.apikey ? (
              <div className="group relative">
                <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-6 rounded-2xl font-mono text-lg text-center select-all transition-all duration-300 group-hover:scale-[1.02] shadow-2xl">
                  {userData.apikey}
                </div>
                <button
                  onClick={() => navigator.clipboard.writeText(userData.apikey)}
                  className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg transition-all duration-200"
                >
                  📋 Copy
                </button>
              </div>
            ) : (
              <button
                onClick={generateAPIKey}
                disabled={generating}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-6 px-8 rounded-2xl text-xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {generating ? '⏳ Generating...' : '🎯 Generate My API Key'}
              </button>
            )}

            <div className="mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={upgradePlan}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-4 px-6 rounded-xl text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
              >
                🚀 Upgrade to VIP Plan
              </button>
              <p className="text-xs text-gray-500 mt-2 text-center">
                VIP: Unlimited text, premium images, priority support
              </p>
            </div>
          </motion.div>
        </div>

        {/* Usage Info */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-16 bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50"
        >
          <h3 className="text-2xl font-bold mb-6 text-gray-800 text-center">API Usage</h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-indigo-600 mb-2">1 Credit</div>
              <p className="text-sm text-gray-600">Per 100 tokens</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-600 mb-2">5 Credits</div>
              <p className="text-sm text-gray-600">Image Generation</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">VIP Bonus</div>
              <p className="text-sm text-gray-600">2x credits/req</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
    </div>
  );
}
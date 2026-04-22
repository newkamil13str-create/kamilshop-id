import { Inter } from 'next/font/google'
import './globals.css'
import { SessionProvider } from 'next-auth/react'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from '@/components/providers/AuthProvider'
import { Analytics } from '@vercel/analytics/react'

const inter = Inter({ 
  subsets: ['latin'], 
  variable: '--font-inter',
  display: 'swap' 
})

export const metadata = {
  title: {
    default: 'KamilShop AI - Premium API Keys',
    template: '%s | KamilShop AI'
  },
  description: 'Generate premium AI API Keys for ChatGPT, DALL-E & more. VIP plans with unlimited text, premium images & priority support.',
  keywords: 'ai api key, openai api, chatgpt api, dalle api, kamilshop, ai platform',
  authors: [{ name: 'KamilShop', url: 'https://kamilshop.my.id' }],
  creator: 'KamilShop Team',
  publisher: 'KamilShop',
  themeColor: '#4F46E5',
  applicationName: 'KamilShop AI',
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://kamilshop.my.id'),
  openGraph: {
    title: 'KamilShop AI - Premium API Keys',
    description: 'Your own AI API Key platform with VIP features',
    url: 'https://kamilshop.my.id',
    siteName: 'KamilShop AI',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'KamilShop AI',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KamilShop AI - Premium API Keys',
    description: 'Generate your own AI API Key instantly!',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification',
  },
}

export default function RootLayout({ children }) {
  return (
    <html 
      lang="id" 
      suppressHydrationWarning
      className="scroll-smooth"
    >
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#4F46E5" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-gradient-to-br from-slate-50 to-indigo-50`}>
        <SessionProvider>
          <AuthProvider>
            {children}
            <Toaster 
              position="top-right"
              reverseOrder={false}
              gutter={8}
              containerStyle={{ top: 20 }}
              toastOptions={{
                style: {
                  background: 'rgb(17 24 39)',
                  color: '#f8fafc',
                  backdropFilter: 'blur(16px) saturate(180%)',
                },
                success: {
                  iconTheme: {
                    primary: '#10b981',
                    secondary: '#f8fafc',
                  },
                },
                error: {
                  iconTheme: {
                    primary: '#ef4444',
                    secondary: '#f8fafc',
                  },
                },
              }}
            />
            <Analytics />
          </AuthProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
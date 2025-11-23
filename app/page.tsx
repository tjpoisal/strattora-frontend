'use client'
import { useRouter } from 'next/navigation'
export default function Home() {
  const router = useRouter()
  return (
    <main className="min-h-screen flex items-center justify-center bg-charcoal">
      <div className="glass-strong rounded-3xl p-16 max-w-2xl w-full mx-4">
        <h1 className="text-7xl font-light text-gold mb-4">Strattora</h1>
        <p className="text-3xl font-light tracking-[3px] mb-2">IQ³ Suite</p>
        <p className="text-lg font-light opacity-60 mb-12">Intelligent Beauty Business Management</p>
        <div className="space-y-4 mb-8">
          <div className="border-l-4 border-gold pl-4 py-2"><span>Smart Scheduling with Lexxi AI</span></div>
          <div className="border-l-4 border-silver pl-4 py-2"><span>Complete Inventory Management</span></div>
          <div className="border-l-4 border-rose-gold pl-4 py-2"><span>Advanced CRM & Analytics</span></div>
        </div>
        <div className="space-y-4">
          <button onClick={() => router.push('/auth/login')} className="w-full glass border-2 border-gold py-4 rounded-xl text-lg font-medium hover:scale-105 transition-transform">Get Started</button>
          <button className="w-full border border-white/40 py-4 rounded-xl text-lg font-light hover:bg-white/10 transition-colors">Watch Demo</button>
          <p className="text-center text-sm text-gold cursor-pointer hover:underline">Already have an account? Sign In</p>
        </div>
      </div>
    </main>
  )
}

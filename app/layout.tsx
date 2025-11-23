import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = {
  title: 'Strattora IQ³ Suite',
  description: 'Intelligent Beauty Business Management'
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}

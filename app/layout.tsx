import './globals.css'
import type { Metadata } from 'next'
export const metadata: Metadata = { title:'HYZEN Lahore · Finance Tracker', description:'Student finance operations for PROJECT HYZEN LAHORE' }
export default function RootLayout({children}:{children:React.ReactNode}){ return <html lang="en"><body>{children}</body></html> }

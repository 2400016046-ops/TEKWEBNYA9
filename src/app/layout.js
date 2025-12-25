'use client'

import './globals.css'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function RootLayout({ children }) {
  const pathname = usePathname()

  const linkClass = (path) =>
    pathname === path
      ? 'text-indigo-600 font-medium border-b-2 border-indigo-600'
      : 'text-slate-600 hover:text-indigo-500'

  return (
    <html lang="id">
      <body className="bg-slate-100 text-slate-800">

        {/* NAVBAR */}
        <header className="bg-white/80 backdrop-blur border-b">
          <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <span className="text-lg font-semibold text-indigo-600">
              Tekweb Blog
            </span>

            <div className="flex gap-6 text-sm">
              <Link href="/" className={linkClass('/')}>Home</Link>
              <Link href="/about" className={linkClass('/about')}>About</Link>
              <Link href="/blog" className={linkClass('/blog')}>Blog</Link>
            </div>
          </nav>
        </header>

        {/* CONTENT */}
        <main className="max-w-6xl mx-auto px-6 py-12">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="border-t bg-white/70">
          <div className="max-w-6xl mx-auto px-6 py-4 text-center text-xs text-slate-500">
            © 2025 • Praktikum Teknologi Web • Next.js App Router
          </div>
        </footer>

      </body>
    </html>
  )
}

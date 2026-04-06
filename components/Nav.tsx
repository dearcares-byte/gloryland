'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Leadership', href: '/leadership' },
  { label: 'Outreaches', href: '/outreaches' },
  { label: 'Events', href: '/events' },
  { label: 'Gallery', href: '/gallery' },
]

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">

        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: '#5A8A3C' }}>
            GL
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold" style={{ color: '#2D5016' }}>Glory Land Mission</p>
            <p className="text-[10px] font-medium" style={{ color: '#5A8A3C' }}>Community · Empowerment · Love</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map(l => {
            const active = pathname === l.href
            return (
              <Link key={l.href} href={l.href}
                className="px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                style={{
                  color: active ? '#2D5016' : '#555',
                  background: active ? '#EBF5E1' : 'transparent',
                }}
              >
                {l.label}
              </Link>
            )
          })}
          <a href="/donation"
            className="ml-3 px-5 py-2 rounded-full text-sm font-semibold text-white transition-opacity hover:opacity-90"
            style={{ background: '#5A8A3C' }}
          >
            Donate
          </a>
        </nav>

        <button className="md:hidden p-2 rounded-lg" onClick={() => setOpen(!open)} style={{ color: '#2D5016' }}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t bg-white px-6 py-4 flex flex-col gap-1" style={{ borderColor: '#E8E8E8' }}>
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="py-2.5 px-3 rounded-lg text-sm font-medium"
              style={{ color: '#333' }}
            >
              {l.label}
            </Link>
          ))}
          <a href="/donation" onClick={() => setOpen(false)}
            className="mt-2 py-3 rounded-full text-sm font-semibold text-center text-white"
            style={{ background: '#5A8A3C' }}
          >
            Donate
          </a>
        </div>
      )}
    </header>
  )
}

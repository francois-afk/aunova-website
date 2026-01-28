'use client'

import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-emerald-600">Aunova</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className={`transition ${isActive('/') ? 'text-emerald-600 underline' : 'text-gray-700 hover:text-emerald-600'}`}>
              Home
            </Link>
            <Link href="/about" className={`transition ${isActive('/about') ? 'text-emerald-600 underline' : 'text-gray-700 hover:text-emerald-600'}`}>
              About
            </Link>
            <Link href="/contact" className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition">
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className={`block py-2 transition ${isActive('/') ? 'text-emerald-600 underline' : 'text-gray-700 hover:text-emerald-600'}`}>
              Home
            </Link>
            <Link href="/about" className={`block py-2 transition ${isActive('/about') ? 'text-emerald-600 underline' : 'text-gray-700 hover:text-emerald-600'}`}>
              About
            </Link>
            <Link href="/contact" className="block bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition">
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

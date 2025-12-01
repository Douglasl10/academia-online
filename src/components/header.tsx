"use client"

import Link from "next/link"
import { useState } from "react"


export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-black text-white shadow-lg">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <Link href="/dashboard" className="text-2xl font-bold text-red-500">LifeFit</Link>

            <div className="hidden md:flex gap-6 items-center">
                <Link href="/" className="hover:text-red-500 transition">Inicio</Link>
                <Link href="#planos" className="hover:text-red-500 transition">Planos</Link>
                <Link href="#recursos" className="hover:text-red-500 transition">Recursos</Link>
                <Link href="/login" className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 transition">Login</Link>
            </div>

            <button className="md:hidden text-red-500" onClick={() => setMenuOpen(!menuOpen)}>
                ☰
            </button>
        </nav>

        {menuOpen && (
            <div className="md:hiddn bg-gray-900 px-4 py-4 space-y-2">
                <Link href="/" className="block hover:text-red-500">Inicio</Link>
                <Link href="#planos" className="block hover:text-red-500">Planos</Link>
                <Link href="#recursos" className="block hover:text-red-500">Recursos</Link>
                <Link href="/login" className="block hover:text-red-500">Login</Link>
            </div>
        )}
    </header>
  )
}

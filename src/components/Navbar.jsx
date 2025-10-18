import React from 'react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-slate-900/40">
      <nav className="container flex items-center justify-between py-4">
        <a href="#home" className="text-lg font-extrabold tracking-tight">
          <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">MyPortfolio</span>
        </a>
        <ul className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-slate-200/90 hover:text-white transition-colors duration-200"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="md:inline-block hidden rounded-full bg-gradient-to-r from-blue-600 to-fuchsia-600 px-4 py-2 text-sm font-semibold shadow-lg shadow-fuchsia-800/20 hover:shadow-fuchsia-700/30 transition-shadow">Contact</a>
      </nav>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </header>
  )
}

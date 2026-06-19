import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingCart, Bell, Search } from 'lucide-react'
import logo1 from '../assets/logo1.png'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Beranda', href: '/' },
    { label: 'Laga', href: '#matches' },
    { label: 'Liga', href: '#leagues' },
    { label: 'Tentang', href: '#about' },
  ]

  const isActive = (href: string) => location.pathname === href

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm shadow-sm'
    }`}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <img
              src={logo1}
              alt="Bolatix"
              className="h-8 object-contain group-hover:opacity-90 transition-opacity"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-red-600 ${
                  isActive(link.href) ? 'text-red-600' : 'text-gray-600'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
              <Search size={18} />
            </button>
            <button className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
              <Bell size={18} />
            </button>
            <button className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all relative">
              <ShoppingCart size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-600 rounded-full" />
            </button>
            <Link
              to="/login"
              className="text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors px-3 py-2"
            >
              Masuk
            </Link>
            <Link
              to="/register"
              className="btn-primary text-sm py-2 px-5"
            >
              Daftar
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-red-600 rounded-lg transition-all"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-gray-100 flex gap-2">
              <Link
                to="/login"
                className="flex-1 text-center btn-outline text-sm py-2.5"
              >
                Masuk
              </Link>
              <Link
                to="/register"
                className="flex-1 text-center btn-primary text-sm py-2.5"
              >
                Daftar
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

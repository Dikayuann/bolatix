import { Mail, Phone, MapPin } from 'lucide-react'

const InstagramIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
)

const TwitterIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

const FacebookIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

const YoutubeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
)

const AppleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.09 2.31-.83 3.5-.8 1.63.04 2.87.67 3.5 1.58-3.04 1.83-2.52 5.92.5 7.02-.75 1.95-1.87 3.65-2.58 4.37zm-2.91-14.1c-.24-1.69 1.14-3.3 2.81-3.67.28 1.76-1.38 3.33-2.81 3.67z" />
  </svg>
)

const PlayStoreIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.523 15.341l-3.208-3.208v-.265l3.208-3.209 4.793 2.736c.645.367.645.967 0 1.334l-4.793 2.612zm-3.64-3.64L3.151 22.434c.433.456 1.155.511 1.996.046l8.736-4.944-3.208-3.208zm0-.266L3.151 1.566c.433-.456 1.155-.511 1.996-.046l8.736 4.944-3.208 3.208zM2.875 1.751c-.144.153-.217.404-.217.728v19.042c0 .324.073.575.217.728l.046.038L12.483 12v-.17L2.921 1.713l-.046.038z"/>
  </svg>
)

const socialIcons = [
  { Icon: InstagramIcon, label: 'Instagram' },
  { Icon: TwitterIcon, label: 'Twitter / X' },
  { Icon: FacebookIcon, label: 'Facebook' },
  { Icon: YoutubeIcon, label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-10 pb-6 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Logo & tagline */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-9 h-9 bg-red-600 rounded-xl flex items-center justify-center shadow-red">
            <span className="text-white font-black text-sm">B</span>
          </div>
          <span className="font-black text-2xl tracking-tight">
            <span className="text-red-500">Bola</span>
            <span className="text-white">tix</span>
          </span>
        </div>
        <p className="text-gray-400 text-sm mb-6 max-w-xs">
          Platform tiket sepak bola terpercaya & resmi di Indonesia. Beli tiket, nonton bola!
        </p>

        {/* Links Grid */}
        <div className="grid grid-cols-2 gap-6 mb-8 border-t border-gray-800 pt-6">
          <div>
            <h4 className="font-bold text-sm mb-3 text-gray-200">Tiket</h4>
            <ul className="space-y-2">
              {['Tiket Timnas', 'Tiket Liga 1', 'Tiket Piala FA', 'Tiket Lainnya'].map(l => (
                <li key={l}>
                  <a href="#" className="text-gray-400 text-xs hover:text-red-400 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-3 text-gray-200">Bantuan</h4>
            <ul className="space-y-2">
              {['FAQ', 'Cara Beli', 'Syarat & Ketentuan', 'Kebijakan Privasi'].map(l => (
                <li key={l}>
                  <a href="#" className="text-gray-400 text-xs hover:text-red-400 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-3 text-gray-200">Perusahaan</h4>
            <ul className="space-y-2">
              {['Tentang Kami', 'Karir', 'Press', 'Kemitraan'].map(l => (
                <li key={l}>
                  <a href="#" className="text-gray-400 text-xs hover:text-red-400 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-3 text-gray-200">Kontak</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-gray-400 text-xs">
                <Mail size={12} className="flex-shrink-0 text-red-500" />
                halo@bolatix.id
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-xs">
                <Phone size={12} className="flex-shrink-0 text-red-500" />
                021-1234-5678
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-xs">
                <MapPin size={12} className="flex-shrink-0 text-red-500" />
                Jl. Jend. Sudirman, Jakarta 12190
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-5 flex flex-col items-center justify-center gap-6">
          <p className="text-gray-500 text-xs text-center">
            © 2025 Bolatix. Semua hak dilindungi.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socialIcons.map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-red-600 text-white flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <Icon />
              </a>
            ))}
          </div>

          {/* App links */}
          <div className="flex gap-2">
            <a href="#" className="flex items-center gap-2 px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-all text-white">
              <AppleIcon />
              <div>
                <p className="text-[9px] text-gray-400 leading-none">Download di</p>
                <p className="text-xs font-semibold text-white leading-tight">App Store</p>
              </div>
            </a>
            <a href="#" className="flex items-center gap-2 px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-all text-white">
              <PlayStoreIcon />
              <div>
                <p className="text-[9px] text-gray-400 leading-none">Download di</p>
                <p className="text-xs font-semibold text-white leading-tight">Google Play</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

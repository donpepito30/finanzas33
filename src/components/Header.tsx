'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Mail, TrendingUp, Search } from 'lucide-react';
import { categories } from '@/lib/articles';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsletterOpen, setNewsletterOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full glass-card border-b border-emerald-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-emerald-800 tracking-tight">
                Finanzas<span className="text-emerald-600">Claras</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              <Link href="/" className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 transition-all duration-200">
                Inicio
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/?categoria=${encodeURIComponent(cat)}`}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 transition-all duration-200"
                >
                  {cat}
                </Link>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="#newsletter"
                onClick={(e) => { e.preventDefault(); setNewsletterOpen(true); }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white text-sm font-semibold rounded-xl hover:from-emerald-700 hover:to-emerald-800 shadow-lg shadow-emerald-500/25 transition-all duration-200 hover:shadow-emerald-500/40"
              >
                <Mail className="w-4 h-4" />
                Newsletter
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-emerald-50 transition-colors"
              aria-label="Menú"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-emerald-100/50 bg-white/90 backdrop-blur-xl">
            <div className="px-4 py-3 space-y-1">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-emerald-50"
              >
                Inicio
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/?categoria=${encodeURIComponent(cat)}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-emerald-50"
                >
                  {cat}
                </Link>
              ))}
              <div className="pt-2">
                <button
                  onClick={() => { setMobileMenuOpen(false); setNewsletterOpen(true); }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 text-white text-sm font-semibold rounded-xl"
                >
                  <Mail className="w-4 h-4" />
                  Newsletter
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Newsletter Modal */}
      {newsletterOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={() => setNewsletterOpen(false)}>
          <div className="glass-card rounded-2xl p-8 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/25">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Únete a nuestra Newsletter</h3>
              <p className="text-slate-500 mt-2 text-sm">Recibe cada semana los mejores consejos de finanzas personales directamente en tu correo.</p>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setNewsletterOpen(false); }} className="space-y-4">
              <input
                type="email"
                placeholder="tu@email.com"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-sm"
              />
              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-xl hover:from-emerald-700 hover:to-emerald-800 shadow-lg shadow-emerald-500/25 transition-all"
              >
                Suscribirme Gratis
              </button>
              <p className="text-xs text-slate-400 text-center">Sin spam. Cancela cuando quieras.</p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Mail, TrendingUp, Sparkles } from 'lucide-react';
import { categories } from '@/lib/articles';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsletterOpen, setNewsletterOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full glass-nav">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-all duration-300 group-hover:scale-105">
                <TrendingUp className="w-5 h-5 text-white" />
                <div className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full gradient-accent border-2 border-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-tight leading-none">
                  <span className="text-emerald-700">Finanzas</span>
                  <span className="text-navy-700">Claras</span>
                </span>
                <span className="text-[10px] font-semibold tracking-widest uppercase text-gold-500 leading-none mt-0.5">Hoy</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              <Link href="/" className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 transition-all duration-200">
                Inicio
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/?categoria=${encodeURIComponent(cat)}`}
                  className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-emerald-700 hover:bg-emerald-50/80 transition-all duration-200"
                >
                  {cat}
                </Link>
              ))}
              <Link
                href="/calculadoras"
                className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-emerald-700 hover:bg-emerald-50/80 transition-all duration-200"
              >
                Calculadoras
              </Link>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => setNewsletterOpen(true)}
                className="btn-primary inline-flex items-center gap-2 text-sm"
              >
                <Sparkles className="w-4 h-4" />
                Newsletter
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-emerald-50 transition-colors"
              aria-label="Menú"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-emerald-100/50 bg-white/95 backdrop-blur-xl">
            <div className="px-4 py-3 space-y-1">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-emerald-50">Inicio</Link>
              {categories.map((cat) => (
                <Link key={cat} href={`/?categoria=${encodeURIComponent(cat)}`} onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-emerald-50">{cat}</Link>
              ))}
              <Link href="/calculadoras" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-emerald-50">Calculadoras</Link>
              <div className="pt-2 border-t border-slate-100">
                <button onClick={() => { setMobileMenuOpen(false); setNewsletterOpen(true); }} className="w-full btn-primary inline-flex items-center justify-center gap-2 text-sm">
                  <Sparkles className="w-4 h-4" /> Newsletter
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Newsletter Modal */}
      {newsletterOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-[fadeIn_0.2s_ease]" onClick={() => setNewsletterOpen(false)}>
          <div className="glass-card-premium rounded-3xl p-8 sm:p-10 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/25 animate-float">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900">Únete a nuestra Newsletter</h3>
              <p className="text-slate-500 mt-2 text-sm">Recibe cada semana los mejores consejos de finanzas directamente en tu correo.</p>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setNewsletterOpen(false); }} className="space-y-4">
              <input type="email" placeholder="tu@email.com" required className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-sm bg-white/60" />
              <button type="submit" className="w-full py-3.5 btn-primary text-center rounded-xl shadow-lg shadow-emerald-500/25">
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

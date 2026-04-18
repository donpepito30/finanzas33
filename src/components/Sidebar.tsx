import Link from 'next/link';
import { User, Calculator, ArrowRight, ExternalLink, TrendingUp, BookOpen, Shield, Star } from 'lucide-react';
import type { Article } from '@/lib/articles';

interface SidebarProps {
  article: Article;
  relatedArticles: Article[];
}

export default function Sidebar({ article, relatedArticles }: SidebarProps) {
  return (
    <aside className="space-y-6">
      {/* Author Widget */}
      <div className="glass-card-premium rounded-2xl p-6 gradient-card-shine">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-2xl gradient-emerald-navy flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <User className="w-7 h-7 text-white" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900">Carlos Mendoza</h4>
            <p className="text-emerald-600 text-sm font-medium">Analista Financiero</p>
          </div>
        </div>
        <p className="text-slate-500 text-sm leading-relaxed mb-4">
          Consultor financiero con más de 15 años de experiencia en mercados internacionales. 
          Certificado CFA y especialista en educación financiera personal.
        </p>
        <div className="flex gap-2 text-xs flex-wrap">
          <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-lg font-medium border border-emerald-100">CFA</span>
          <span className="px-2.5 py-1 bg-amber-50 text-amber-700 rounded-lg font-medium border border-amber-100">15+ años</span>
          <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-lg font-medium border border-blue-100">ETFs</span>
        </div>
      </div>

      {/* Financial Calculator Widget */}
      <div className="glass-card-premium rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl gradient-accent flex items-center justify-center shadow-lg shadow-amber-500/20">
            <Calculator className="w-5 h-5 text-white" />
          </div>
          <h4 className="font-bold text-slate-900">Calculadoras Financieras</h4>
        </div>
        <p className="text-slate-500 text-sm mb-4">Herramientas gratuitas para calcular y planificar tus finanzas.</p>
        <div className="space-y-2">
          <Link href="/calculadoras/interes-compuesto" className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-emerald-50 to-white hover:from-emerald-100 hover:to-emerald-50/50 transition-all duration-200 group border border-emerald-100/50">
            <div className="flex items-center gap-2.5">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium text-slate-700">Interés Compuesto</span>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
          </Link>
          <Link href="/calculadoras/roi" className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-blue-50 to-white hover:from-blue-100 hover:to-blue-50/50 transition-all duration-200 group border border-blue-100/50">
            <div className="flex items-center gap-2.5">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-slate-700">Retorno de Inversión (ROI)</span>
            </div>
            <ArrowRight className="w-4 h-4 text-blue-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
          </Link>
          <Link href="/calculadoras/hipoteca" className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-purple-50 to-white hover:from-purple-100 hover:to-purple-50/50 transition-all duration-200 group border border-purple-100/50">
            <div className="flex items-center gap-2.5">
              <Calculator className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-slate-700">Cuota Hipotecaria</span>
            </div>
            <ArrowRight className="w-4 h-4 text-purple-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
          </Link>
          <Link href="/calculadoras/50-30-20" className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-amber-50 to-white hover:from-amber-100 hover:to-amber-50/50 transition-all duration-200 group border border-amber-100/50">
            <div className="flex items-center gap-2.5">
              <Star className="w-4 h-4 text-amber-600" />
              <span className="text-sm font-medium text-slate-700">Regla 50/30/20</span>
            </div>
            <ArrowRight className="w-4 h-4 text-amber-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200" />
          </Link>
        </div>
      </div>

      {/* Affiliate CTA */}
      <div className="rounded-2xl p-6 relative overflow-hidden shadow-xl">
        <div className="absolute inset-0 gradient-emerald-navy" />
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-amber-300" />
            <h4 className="font-bold text-white">Recurso Recomendado</h4>
          </div>
          <p className="text-emerald-100/80 text-sm leading-relaxed mb-4">
            La plataforma #1 de inversión automatizada. Empieza a invertir en fondos 
            indexados globales desde solo 3€ al mes.
          </p>
          <a
            href="https://www.indexacapital.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 w-full justify-center px-4 py-3 btn-gold rounded-xl text-sm"
          >
            Empieza Gratis Aquí
            <ExternalLink className="w-4 h-4" />
          </a>
          <div className="flex items-center gap-1.5 mt-3">
            <Shield className="w-3 h-3 text-emerald-300" />
            <p className="text-emerald-300/70 text-xs">Regulado por CNMV</p>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <div className="glass-card-premium rounded-2xl p-6">
          <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-6 h-0.5 gradient-accent rounded-full" />
            Artículos Relacionados
          </h4>
          <div className="space-y-3">
            {relatedArticles.map((related) => (
              <Link
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="block p-3 rounded-xl hover:bg-emerald-50/80 transition-all duration-200 group gradient-card-shine"
              >
                <h5 className="text-sm font-semibold text-slate-800 group-hover:text-emerald-700 transition-colors line-clamp-2 leading-snug">
                  {related.title}
                </h5>
                <p className="text-xs text-slate-400 mt-1.5">{related.readTime} · {related.category}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

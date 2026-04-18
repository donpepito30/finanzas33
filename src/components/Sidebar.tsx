import Link from 'next/link';
import { User, Calculator, BookOpen, ArrowRight, ExternalLink } from 'lucide-react';
import type { Article } from '@/lib/articles';

interface SidebarProps {
  article: Article;
  relatedArticles: Article[];
}

export default function Sidebar({ article, relatedArticles }: SidebarProps) {
  return (
    <aside className="space-y-6">
      {/* Author Widget */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/25">
            <User className="w-7 h-7 text-white" />
          </div>
          <div>
            <h4 className="font-bold text-slate-900">Carlos Mendoza</h4>
            <p className="text-emerald-600 text-sm font-medium">Analista Financiero</p>
          </div>
        </div>
        <p className="text-slate-500 text-sm leading-relaxed mb-4">
          Consultor financiero con más de 15 años de experiencia en mercados internacionales. 
          Certificado CFA y especialista en educación financiera personal. Mi misión es hacer 
          que las finanzas sean accesibles para todos.
        </p>
        <div className="flex gap-2 text-xs text-slate-400">
          <span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg">CFA</span>
          <span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg">15+ años</span>
          <span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg">ETFs</span>
        </div>
      </div>

      {/* Financial Calculator Widget */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
            <Calculator className="w-5 h-5 text-amber-600" />
          </div>
          <h4 className="font-bold text-slate-900">Calculadoras Financieras</h4>
        </div>
        <p className="text-slate-500 text-sm mb-4">Herramientas gratuitas para calcular tu interés compuesto, ROI, presupuesto y más.</p>
        <div className="space-y-2">
          <a href="#" className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 transition-colors group">
            <div className="flex items-center gap-2">
              <span className="text-emerald-600">📊</span>
              <span className="text-sm font-medium text-slate-700">Interés Compuesto</span>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#" className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 transition-colors group">
            <div className="flex items-center gap-2">
              <span className="text-emerald-600">💰</span>
              <span className="text-sm font-medium text-slate-700">Retorno de Inversión (ROI)</span>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#" className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 transition-colors group">
            <div className="flex items-center gap-2">
              <span className="text-emerald-600">🏠</span>
              <span className="text-sm font-medium text-slate-700">Cuota Hipotecaria</span>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#" className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 transition-colors group">
            <div className="flex items-center gap-2">
              <span className="text-emerald-600">📋</span>
              <span className="text-sm font-medium text-slate-700">Regla 50/30/20</span>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      {/* Affiliate CTA */}
      <div className="rounded-2xl p-6 bg-gradient-to-br from-emerald-600 to-emerald-800 text-white shadow-xl shadow-emerald-500/25">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="w-5 h-5 text-emerald-200" />
          <h4 className="font-bold">Recurso Recomendado</h4>
        </div>
        <p className="text-emerald-100 text-sm leading-relaxed mb-4">
          Descubre la plataforma #1 de inversión automatizada. Empieza a invertir en fondos 
          indexados globales desde solo 3€ al mes sin comisiones de apertura.
        </p>
        <a
          href="#"
          className="inline-flex items-center gap-2 w-full justify-center px-4 py-3 bg-white text-emerald-700 font-bold rounded-xl hover:bg-emerald-50 transition-colors text-sm"
        >
          Empieza Gratis Aquí
          <ExternalLink className="w-4 h-4" />
        </a>
        <p className="text-emerald-300 text-xs mt-3 text-center">*Enlace de afiliado. Puede generar comisiones.</p>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <div className="glass-card rounded-2xl p-6">
          <h4 className="font-bold text-slate-900 mb-4">Artículos Relacionados</h4>
          <div className="space-y-3">
            {relatedArticles.map((related) => (
              <Link
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="block p-3 rounded-xl hover:bg-emerald-50 transition-colors group"
              >
                <h5 className="text-sm font-semibold text-slate-800 group-hover:text-emerald-700 transition-colors line-clamp-2">
                  {related.title}
                </h5>
                <p className="text-xs text-slate-400 mt-1">{related.readTime}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}

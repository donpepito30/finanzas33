import ArticleCard from '@/components/ArticleCard';
import FeaturedArticle from '@/components/FeaturedArticle';
import CompactArticleCard from '@/components/CompactArticleCard';
import NewsletterForm from '@/components/NewsletterForm';
import { articles, categories, getArticlesByCategory } from '@/lib/articles';
import Link from 'next/link';
import { ArrowRight, TrendingUp, Sparkles } from 'lucide-react';

const categoryIcons: Record<string, { icon: string; color: string; gradient: string }> = {
  'Inversión': { icon: '📈', color: 'text-emerald-700', gradient: 'from-emerald-500 to-teal-600' },
  'Ahorro': { icon: '💰', color: 'text-amber-700', gradient: 'from-amber-500 to-orange-500' },
  'Mercados': { icon: '📊', color: 'text-blue-700', gradient: 'from-blue-500 to-indigo-600' },
  'Crypto': { icon: '₿', color: 'text-purple-700', gradient: 'from-purple-500 to-violet-600' },
};

export default async function Home({ searchParams }: { searchParams: Promise<{ categoria?: string; page?: string }> }) {
  const params = await searchParams;
  const activeCategory = params.categoria || '';
  const currentPage = parseInt(params.page || '1', 10);

  // === CATEGORY FILTER VIEW (paginated) ===
  if (activeCategory) {
    const filteredArticles = getArticlesByCategory(activeCategory);
    const perPage = 6;
    const totalPages = Math.ceil(filteredArticles.length / perPage);
    const paginatedArticles = filteredArticles.slice((currentPage - 1) * perPage, currentPage * perPage);
    const catMeta = categoryIcons[activeCategory] || { icon: '📁', color: 'text-slate-700', gradient: 'from-slate-500 to-slate-600' };

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link href="/" className="hover:text-emerald-700 transition-colors">Inicio</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">{activeCategory}</span>
        </nav>

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <span className="text-3xl">{catMeta.icon}</span>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{activeCategory}</h1>
            <p className="text-slate-600 text-sm mt-1">{filteredArticles.length} artículos encontrados</p>
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {paginatedArticles.map((article, index) => (
            <ArticleCard key={article.slug} article={article} index={index} />
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            {currentPage > 1 && (
              <Link
                href={`/?categoria=${encodeURIComponent(activeCategory)}&page=${currentPage - 1}`}
                className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-emerald-300 hover:text-emerald-800 transition-all text-sm font-medium"
              >
                Anterior
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Link
                key={page}
                href={`/?categoria=${encodeURIComponent(activeCategory)}&page=${page}`}
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-medium transition-all ${
                  page === currentPage
                    ? 'gradient-primary text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-emerald-300'
                }`}
              >
                {page}
              </Link>
            ))}
            {currentPage < totalPages && (
              <Link
                href={`/?categoria=${encodeURIComponent(activeCategory)}&page=${currentPage + 1}`}
                className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-emerald-300 hover:text-emerald-800 transition-all text-sm font-medium"
              >
                Siguiente
              </Link>
            )}
          </div>
        )}
      </div>
    );
  }

  // === DEFAULT HOMEPAGE (magazine layout) ===
  const featuredArticle = articles[0];
  const recentArticles = articles.slice(1, 4); // 3 recent articles

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-400/8 rounded-full blur-3xl" />
          <div className="absolute inset-0 opacity-[0.04]" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 bg-white/15 backdrop-blur-sm border border-white/20 text-emerald-100">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              Guías actualizadas para 2026
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
              Descubre cómo hacer{' '}
              <span className="relative">
                <span className="relative z-10 gradient-text-gold">crecer tu dinero</span>
              </span>
              <br />en 2026
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-emerald-50/90 leading-relaxed max-w-2xl mx-auto">
              Guías prácticas de inversión, ahorro, criptomonedas y finanzas personales.
              Toma el control de tu futuro financiero con contenido experto que funciona.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a href="#destacado" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-emerald-800 font-bold rounded-2xl hover:bg-emerald-50 shadow-xl shadow-black/15 transition-all duration-300 hover:-translate-y-0.5 text-sm">
                <TrendingUp className="w-4 h-4" />
                Explorar Artículos
              </a>
              <a href="#newsletter" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/15 backdrop-blur-sm text-white font-bold rounded-2xl border border-white/25 hover:bg-white/25 transition-all duration-300 text-sm">
                <Sparkles className="w-4 h-4" />
                Newsletter Gratuita
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Category Quick Nav */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-2.5">
          {categories.map((cat) => {
            const meta = categoryIcons[cat] || { icon: '📁', color: 'text-slate-700', gradient: 'from-slate-500 to-slate-600' };
            const count = getArticlesByCategory(cat).length;
            return (
              <Link
                key={cat}
                href={`/?categoria=${encodeURIComponent(cat)}`}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-white border border-slate-200 text-slate-700 hover:border-emerald-300 hover:text-emerald-800 shadow-sm hover:shadow-md transition-all duration-300 group"
              >
                <span>{meta.icon}</span>
                <span>{cat}</span>
                <span className="text-xs text-slate-400 group-hover:text-emerald-500">({count})</span>
              </Link>
            );
          })}
          <Link href="/calculadoras" className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-white text-amber-700 hover:text-amber-800 border-amber-200 hover:border-amber-300 shadow-sm hover:shadow-md transition-all duration-300">
            🧮 Calculadoras
          </Link>
        </div>
      </section>

      {/* ═══ SECTION 1: Featured Article + 3 Recent ═══ */}
      <section id="destacado" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-8 h-0.5 gradient-accent rounded-full" />
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Artículo Destacado</h2>
        </div>
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Main featured article - takes 3 columns */}
          <div className="lg:col-span-3">
            <FeaturedArticle article={featuredArticle} index={0} />
          </div>
          {/* Recent articles sidebar - takes 2 columns */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {recentArticles.map((article, index) => (
              <CompactArticleCard key={article.slug} article={article} index={index + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SECTION 2: Category Blocks ═══ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 gradient-accent rounded-full" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Explora por Categoría</h2>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((cat) => {
            const catArticles = getArticlesByCategory(cat);
            const displayArticles = catArticles.slice(0, 2); // Only show 2 per category
            const meta = categoryIcons[cat] || { icon: '📁', color: 'text-slate-700', gradient: 'from-slate-500 to-slate-600' };

            return (
              <div key={cat} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                {/* Category header */}
                <div className={`px-6 py-4 bg-gradient-to-r ${meta.gradient} flex items-center justify-between`}>
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{meta.icon}</span>
                    <h3 className="font-bold text-white">{cat}</h3>
                  </div>
                  <Link
                    href={`/?categoria=${encodeURIComponent(cat)}`}
                    className="flex items-center gap-1 text-white/80 hover:text-white text-xs font-medium transition-colors"
                  >
                    Ver todos ({catArticles.length})
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
                {/* Articles list */}
                <div className="p-4 space-y-1">
                  {displayArticles.map((article, index) => (
                    <CompactArticleCard key={article.slug} article={article} index={index} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ═══ SECTION 3: Calculators CTA ═══ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="bg-white rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-slate-100 shadow-lg">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-60" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-50 rounded-full translate-y-1/2 -translate-x-1/2 opacity-60" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                🧮 Calculadoras <span className="gradient-text-emerald">Financieras</span> Gratuitas
              </h3>
              <p className="mt-2 text-slate-600 max-w-lg">
                Calcula tu interés compuesto, retorno de inversión, cuota hipotecaria y presupuesto 50/30/20 con nuestras herramientas interactivas.
              </p>
            </div>
            <a href="/calculadoras" className="btn-primary inline-flex items-center gap-2 px-8 py-4 text-sm whitespace-nowrap rounded-2xl">
              Ir a Calculadoras
            </a>
          </div>
        </div>
      </section>

      {/* ═══ SECTION 4: Newsletter ═══ */}
      <section id="newsletter" className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-emerald-navy" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-amber-400/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-emerald-300/10 rounded-full blur-2xl" />
        </div>
        <div className="relative max-w-2xl mx-auto px-4 py-14 sm:py-18 text-center">
          <div className="w-14 h-14 rounded-2xl gradient-accent flex items-center justify-center mx-auto mb-5 shadow-lg animate-float">
            <span className="text-xl">✉️</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            No te pierdas ningún consejo financiero
          </h2>
          <p className="mt-3 text-emerald-100/80 max-w-lg mx-auto text-sm sm:text-base">
            Suscríbete a nuestra newsletter semanal y recibe las mejores guías de inversión y ahorro directamente en tu correo.
          </p>
          <NewsletterForm className="mt-7 max-w-md mx-auto" />
          <p className="mt-3 text-emerald-200/50 text-xs">Sin spam. Cancela cuando quieras. +5.000 suscriptores.</p>
        </div>
      </section>
    </>
  );
}

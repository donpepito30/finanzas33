import ArticleCard from '@/components/ArticleCard';
import FeaturedArticle from '@/components/FeaturedArticle';
import CompactArticleCard from '@/components/CompactArticleCard';
import NewsletterForm from '@/components/NewsletterForm';
import AdBanner from '@/components/AdBanner';
import { articles, categories, getArticlesByCategory } from '@/lib/articles';
import Link from 'next/link';
import { ArrowRight, TrendingUp, Sparkles, Flame, BookOpen, Calculator, ChevronRight, Shield, Star } from 'lucide-react';

const categoryIcons: Record<string, { icon: string; color: string; gradient: string; bgLight: string }> = {
  'Inversión': { icon: '📈', color: 'text-emerald-700', gradient: 'from-emerald-500 to-teal-600', bgLight: 'bg-emerald-50' },
  'Ahorro': { icon: '💰', color: 'text-amber-700', gradient: 'from-amber-500 to-orange-500', bgLight: 'bg-amber-50' },
  'Mercados': { icon: '📊', color: 'text-blue-700', gradient: 'from-blue-500 to-indigo-600', bgLight: 'bg-blue-50' },
  'Crypto': { icon: '₿', color: 'text-purple-700', gradient: 'from-purple-500 to-violet-600', bgLight: 'bg-purple-50' },
};

// Curated featured articles for maximum SEO impact
const FEATURED_SLUG = 'invertir-bolsa-desde-cero-guia-principiantes-2026';
const TRENDING_SLUGS = [
  'como-enviar-remesas-latinoamerica-mejores-tasas-2026',
  'fondo-emergencia-guia-completa-crearlo-2026',
  'como-ahorrar-invertir-dolares-latinoamerica-2026',
];

export default async function Home({ searchParams }: { searchParams: Promise<{ categoria?: string; page?: string }> }) {
  const params = await searchParams;
  const activeCategory = params.categoria || '';
  const currentPage = parseInt(params.page || '1', 10);

  // === JSON-LD Structured Data for Homepage ===
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Finanzas Claras Hoy',
    url: 'https://finanzasclarashoy.com',
    description: 'Tu guía de educación financiera, inversión y ahorro personal.',
    inLanguage: 'es',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://finanzasclarashoy.com/?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Finanzas Claras Hoy',
    url: 'https://finanzasclarashoy.com',
    logo: 'https://finanzasclarashoy.com/images/logo.png',
    sameAs: [],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      availableLanguage: 'Spanish',
    },
  };

  // === CATEGORY FILTER VIEW (paginated) ===
  if (activeCategory) {
    const filteredArticles = getArticlesByCategory(activeCategory);
    const perPage = 6;
    const totalPages = Math.ceil(filteredArticles.length / perPage);
    const paginatedArticles = filteredArticles.slice((currentPage - 1) * perPage, currentPage * perPage);
    const catMeta = categoryIcons[activeCategory] || { icon: '📁', color: 'text-slate-700', gradient: 'from-slate-500 to-slate-600', bgLight: 'bg-slate-50' };

    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-slate-500 mb-8">
            <Link href="/" className="hover:text-emerald-700 transition-colors">Inicio</Link>
            <ChevronRight className="w-3.5 h-3.5" />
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
            {paginatedArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} index={0} />
            ))}
          </div>

          {/* Ad Zone between pages */}
          <AdBanner format="leaderboard" slot="category-leaderboard" className="my-10" />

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
      </>
    );
  }

  // === DEFAULT HOMEPAGE (SEO-optimized magazine layout) ===
  const featuredArticle = articles.find(a => a.slug === FEATURED_SLUG) || articles[0];


  // Trending articles (high-volume keywords)
  const trendingArticles = TRENDING_SLUGS
    .map(slug => articles.find(a => a.slug === slug))
    .filter(Boolean) as typeof articles;

  // Category sections - pick 2 articles per category
  const categorySections = categories.map(cat => ({
    name: cat,
    meta: categoryIcons[cat] || { icon: '📁', color: 'text-slate-700', gradient: 'from-slate-500 to-slate-600', bgLight: 'bg-slate-50' },
    articles: getArticlesByCategory(cat).slice(0, 2),
  }));

  // "Recently updated" section - 3 articles not yet shown
  const shownSlugs = new Set([FEATURED_SLUG, ...TRENDING_SLUGS, ...categorySections.flatMap(s => s.articles.map(a => a.slug))]);
  const recentExtras = articles.filter(a => !shownSlugs.has(a.slug)).slice(0, 3);


  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />

      {/* ═══════════════════════════════════════════
          SECTION 0: HERO — Modern Magazine Style
          ═══════════════════════════════════════════ */}
      <section className="relative overflow-hidden" itemScope itemType="https://schema.org/WPHeader">
        {/* Background image with Ken Burns effect */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="hero-bg-image absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
          />
          {/* Multi-layer gradient overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#064E3B]/92 via-[#047857]/82 to-[#0F172A]/94" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#064E3B]/60 via-transparent to-[#0F172A]/50" />
          {/* Dynamic light accents */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-400/8 rounded-full blur-3xl" />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-400/5 rounded-full blur-3xl" />
          {/* Subtle geometric grid */}
          <div className="absolute inset-0 opacity-[0.04]" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }} />
          {/* Diagonal decorative line */}
          <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent rotate-[15deg] translate-x-[200px]" />
          <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-transparent via-white/5 to-transparent rotate-[15deg] translate-x-[350px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28">
          <div className="max-w-7xl mx-auto">
            {/* Top: Badge + Headline */}
            <div className="max-w-3xl text-center mx-auto">
              <div className="hero-animate-up inline-flex items-center gap-2.5 px-5 py-2 rounded-full text-sm font-semibold mb-7 bg-white/[0.12] backdrop-blur-md border border-white/[0.18] text-emerald-100 shadow-lg shadow-black/10">
                <span className="relative flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  <span className="absolute w-2 h-2 rounded-full bg-amber-400/40 animate-ping" />
                </span>
                Guías actualizadas para 2026
              </div>
              <h1 className="hero-animate-up hero-animate-up-delay-1 text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-extrabold text-white leading-[1.1] tracking-tight text-left sm:text-center">
                Tu guía experta para{' '}
                <span className="relative">
                  <span className="relative z-10 gradient-text-gold">hacer crecer tu dinero</span>
                  <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-gradient-to-r from-amber-400/80 via-amber-300 to-amber-400/80 rounded-full" />
                </span>
                {' '}en 2026
              </h1>
              <p className="hero-animate-up hero-animate-up-delay-2 mt-5 text-lg sm:text-xl text-emerald-50/85 leading-relaxed max-w-2xl mx-auto text-left sm:text-center">
                Aprende a invertir, ahorrar y proteger tu patrimonio con guías prácticas escritas por analistas financieros.
                Desde fondos indexados hasta criptomonedas, todo lo que necesitas para tomar mejores decisiones.
              </p>
              {/* CTA Buttons */}
              <div className="hero-animate-up hero-animate-up-delay-3 mt-9 flex flex-col sm:flex-row gap-3 justify-center">
                <a href="#articulos" className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-white text-emerald-800 font-bold rounded-2xl hover:bg-emerald-50 shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 text-sm">
                  <BookOpen className="w-4 h-4" />
                  Explorar Guías
                  <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-200/0 via-emerald-200/20 to-emerald-200/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </a>
                <a href="#newsletter" className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-white/[0.12] backdrop-blur-md text-white font-bold rounded-2xl border border-white/[0.22] hover:bg-white/[0.22] transition-all duration-300 text-sm">
                  <Sparkles className="w-4 h-4" />
                  Newsletter Gratuita
                </a>
              </div>
            </div>

            {/* Stats Bar - Modern glassmorphism cards */}
            <div className="hero-animate-up hero-animate-up-delay-4 mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
              <div className="hero-stat bg-white/[0.08] backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/[0.12] text-center group hover:bg-white/[0.14] transition-all duration-300">
                <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1">30+</div>
                <div className="text-emerald-200/70 text-xs sm:text-sm font-medium">Guías Expertas</div>
              </div>
              <div className="hero-stat bg-white/[0.08] backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/[0.12] text-center group hover:bg-white/[0.14] transition-all duration-300">
                <div className="text-2xl sm:text-3xl font-extrabold gradient-text-gold mb-1">4</div>
                <div className="text-emerald-200/70 text-xs sm:text-sm font-medium">Categorías</div>
              </div>
              <div className="hero-stat bg-white/[0.08] backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/[0.12] text-center group hover:bg-white/[0.14] transition-all duration-300">
                <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1">15+</div>
                <div className="text-emerald-200/70 text-xs sm:text-sm font-medium">Años Experiencia</div>
              </div>
              <div className="hero-stat bg-white/[0.08] backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/[0.12] text-center group hover:bg-white/[0.14] transition-all duration-300">
                <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1">100%</div>
                <div className="text-emerald-200/70 text-xs sm:text-sm font-medium">Gratuito</div>
              </div>
            </div>

            {/* Trust bar at bottom */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-emerald-100/50 text-xs font-medium">
              <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5" /> Contenido verificado</span>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-emerald-100/30" />
              <span className="flex items-center gap-1.5"><Star className="w-3.5 h-3.5" /> Certificado CFA</span>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-emerald-100/30" />
              <span className="flex items-center gap-1.5"><BookOpen className="w-3.5 h-3.5" /> Actualizado 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          AD ZONE: Top Leaderboard (above the fold)
          ═══════════════════════════════════════════ */}
      <AdBanner format="leaderboard" slot="homepage-top" className="max-w-7xl mx-auto px-4 mt-6" />

      {/* ═══════════════════════════════════════════
          SECTION 1: FEATURED ARTICLE — Hero Card
          ═══════════════════════════════════════════ */}
      <section id="articulos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <Flame className="w-4 h-4 text-white" />
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 text-left">Guía Destacada</h2>
        </div>
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Main featured article - takes 3 columns */}
          <div className="lg:col-span-3">
            <FeaturedArticle article={featuredArticle} index={0} />
          </div>
          {/* Quick info sidebar */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex-1">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                Temas clave que cubrimos
              </h3>
              <ul className="space-y-3">
                {categories.map((cat) => {
                  const meta = categoryIcons[cat];
                  const count = getArticlesByCategory(cat).length;
                  return (
                    <li key={cat}>
                      <Link
                        href={`/?categoria=${encodeURIComponent(cat)}`}
                        className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-all duration-200 border border-transparent hover:border-slate-200 group"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{meta.icon}</span>
                          <span className="font-medium text-slate-800 text-sm group-hover:text-emerald-800 transition-colors">{cat}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-500">{count} guías</span>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            {/* Calculators quick access */}
            <Link href="/calculadoras" className="bg-white rounded-2xl p-5 border border-amber-200 shadow-sm hover:shadow-md transition-all duration-300 group flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center shadow-md shrink-0">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-900 text-sm group-hover:text-amber-700 transition-colors">Calculadoras Financieras</h3>
                <p className="text-slate-600 text-xs mt-0.5">Interés compuesto, ROI, hipoteca y más</p>
              </div>
              <ArrowRight className="w-4 h-4 text-amber-600 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 2: TRENDING — High-volume SEO keywords
          ═══════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <Flame className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 text-left">Lo más buscado</h2>
              <p className="text-slate-500 text-xs mt-0.5 text-left">Las guías que más leen nuestros lectores</p>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {trendingArticles.map((article, idx) => (
              <div key={article.slug} className="group relative">
                {/* Ranking number */}
                <div className="absolute -top-3 -left-2 z-10 w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg text-white font-extrabold text-sm">
                  {idx + 1}
                </div>
                <ArticleCard article={article} index={0} />
              </div>
            ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          AD ZONE: In-Feed between content sections
          ═══════════════════════════════════════════ */}
      <AdBanner format="in-feed" slot="homepage-mid" className="max-w-7xl mx-auto px-4 mb-14" />

      {/* ═══════════════════════════════════════════
          SECTION 3: EXPLORE BY CATEGORY — Topic Clusters
          ═══════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 gradient-accent rounded-full" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 text-left">Explora por Categoría</h2>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {categorySections.map(({ name, meta, articles: catArticles }) => (
            <div key={name} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
              {/* Category header */}
              <div className={`px-6 py-4 bg-gradient-to-r ${meta.gradient} flex items-center justify-between`}>
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">{meta.icon}</span>
                  <h3 className="font-bold text-white">{name}</h3>
                </div>
                <Link
                  href={`/?categoria=${encodeURIComponent(name)}`}
                  className="flex items-center gap-1 text-white/80 hover:text-white text-xs font-medium transition-colors"
                >
                  Ver todos ({getArticlesByCategory(name).length})
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
              {/* Articles list */}
              <div className="p-4 space-y-1">
                {catArticles.map((article) => (
                    <CompactArticleCard key={article.slug} article={article} index={0} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 4: LATEST ARTICLES — Fresh content signal
          ═══════════════════════════════════════════ */}
      {recentExtras.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 gradient-accent rounded-full" />
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 text-left">Últimas Guías Publicadas</h2>
                <p className="text-slate-500 text-xs mt-0.5 text-left">Contenido fresco para tomar mejores decisiones financieras</p>
              </div>
            </div>
            <Link
              href="/#articulos"
              className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800 transition-colors"
            >
              Ver todo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentExtras.map((article) => (
              <ArticleCard key={article.slug} article={article} index={0} />
            ))}
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════
          AD ZONE: Leaderboard before CTA sections
          ═══════════════════════════════════════════ */}
      <AdBanner format="leaderboard" slot="homepage-pre-cta" className="max-w-7xl mx-auto px-4 mb-14" />

      {/* ═══════════════════════════════════════════
          SECTION 5: CALCULATORS CTA — Tool for engagement
          ═══════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="bg-white rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-slate-100 shadow-lg">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-60" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-50 rounded-full translate-y-1/2 -translate-x-1/2 opacity-60" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                🧮 Calculadoras <span className="gradient-text-emerald">Financieras</span> Gratuitas
              </h3>
              <p className="mt-2 text-slate-600 max-w-lg text-left">
                Calcula tu interés compuesto, retorno de inversión, cuota hipotecaria y presupuesto 50/30/20 con nuestras herramientas interactivas. Sin registro, 100% gratis.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 justify-center lg:justify-start">
                {['Interés Compuesto', 'ROI', 'Hipoteca', '50/30/20'].map((calc) => (
                  <span key={calc} className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium">
                    {calc}
                  </span>
                ))}
              </div>
            </div>
            <a href="/calculadoras" className="btn-primary inline-flex items-center gap-2 px-8 py-4 text-sm whitespace-nowrap rounded-2xl">
              <Calculator className="w-4 h-4" />
              Ir a Calculadoras
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          SECTION 6: NEWSLETTER — Lead capture
          ═══════════════════════════════════════════ */}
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
          <p className="mt-3 text-emerald-100/80 max-w-lg mx-auto text-sm sm:text-base text-left">
            Suscríbete a nuestra newsletter semanal y recibe las mejores guías de inversión y ahorro directamente en tu correo. Sin spam, solo contenido de valor.
          </p>
          <NewsletterForm className="mt-7 max-w-md mx-auto" />
          <p className="mt-3 text-emerald-200/50 text-xs">Sin spam. Cancela cuando quieras. +5.000 suscriptores.</p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          AD ZONE: Bottom Leaderboard (before footer)
          ═══════════════════════════════════════════ */}
      <AdBanner format="leaderboard" slot="homepage-bottom" className="max-w-7xl mx-auto px-4 py-8" />
    </>
  );
}

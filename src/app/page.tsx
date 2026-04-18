import ArticleCard from '@/components/ArticleCard';
import NewsletterForm from '@/components/NewsletterForm';
import { articles, categories, getArticlesByCategory } from '@/lib/articles';

export default async function Home({ searchParams }: { searchParams: Promise<{ categoria?: string }> }) {
  const params = await searchParams;
  const activeCategory = params.categoria || '';
  const filteredArticles = activeCategory ? getArticlesByCategory(activeCategory) : articles;

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-400/5 rounded-full blur-3xl" />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8 bg-white/10 backdrop-blur-sm border border-white/10 text-emerald-100">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              Guías actualizadas para 2026
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] tracking-tight">
              Descubre cómo hacer{' '}
              <span className="relative">
                <span className="relative z-10 gradient-text-gold">crecer tu dinero</span>
              </span>
              <br />en 2026
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-emerald-100/80 leading-relaxed max-w-2xl mx-auto">
              Guías prácticas de inversión, ahorro, criptomonedas y finanzas personales. 
              Toma el control de tu futuro financiero con contenido experto que funciona.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#articulos"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-emerald-800 font-bold rounded-2xl hover:bg-emerald-50 shadow-xl shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 text-sm"
              >
                Explorar Artículos
              </a>
              <a
                href="#newsletter"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 text-sm"
              >
                Newsletter Gratuita
              </a>
            </div>
            {/* Trust indicators */}
            <div className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-3 text-emerald-200/60 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-lg">📚</span>
                <span>20+ Guías Expertas</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">🔒</span>
                <span>100% Gratuito</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">🧮</span>
                <span>Calculadoras Financieras</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">🎯</span>
                <span>SEO Optimizado</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-wrap justify-center gap-2.5">
          <a
            href="/"
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 border ${
              !activeCategory
                ? 'gradient-primary text-white shadow-lg shadow-emerald-500/20 border-transparent'
                : 'glass-card text-slate-600 hover:text-emerald-700 border-emerald-200/50 hover:border-emerald-300'
            }`}
          >
            Todos
          </a>
          {categories.map((cat) => (
            <a
              key={cat}
              href={`/?categoria=${encodeURIComponent(cat)}`}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 border ${
                activeCategory === cat
                  ? 'gradient-primary text-white shadow-lg shadow-emerald-500/20 border-transparent'
                  : 'glass-card text-slate-600 hover:text-emerald-700 border-emerald-200/50 hover:border-emerald-300'
              }`}
            >
              {cat}
            </a>
          ))}
          <a
            href="/calculadoras"
            className="px-5 py-2.5 rounded-xl text-sm font-medium glass-card text-amber-700 hover:text-amber-800 border-amber-200/50 hover:border-amber-300 transition-all duration-300 flex items-center gap-1.5"
          >
            🧮 Calculadoras
          </a>
        </div>
      </section>

      {/* Articles Grid */}
      <section id="articulos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {activeCategory ? (
              <>
                <span className="gradient-text-emerald">{activeCategory}</span>
              </>
            ) : (
              'Últimos Artículos'
            )}
          </h2>
          <p className="mt-3 text-slate-500 max-w-xl mx-auto text-sm">
            {activeCategory 
              ? `Mostrando ${filteredArticles.length} artículos sobre ${activeCategory.toLowerCase()}`
              : 'Contenido actualizado sobre inversión, ahorro, mercados y criptomonedas.'
            }
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredArticles.map((article, index) => (
            <ArticleCard key={article.slug} article={article} index={index} />
          ))}
        </div>
      </section>

      {/* Calculators CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="glass-card-premium rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-50 rounded-full translate-y-1/2 -translate-x-1/2 opacity-50" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                🧮 Calculadoras <span className="gradient-text-emerald">Financieras</span> Gratuitas
              </h3>
              <p className="mt-2 text-slate-500 max-w-lg">
                Calcula tu interés compuesto, retorno de inversión, cuota hipotecaria y presupuesto 50/30/20 con nuestras herramientas interactivas.
              </p>
            </div>
            <a href="/calculadoras" className="btn-primary inline-flex items-center gap-2 px-8 py-4 text-sm whitespace-nowrap rounded-2xl">
              Ir a Calculadoras
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section id="newsletter" className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-emerald-navy" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-amber-400/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-emerald-300/10 rounded-full blur-2xl" />
        </div>
        <div className="relative max-w-2xl mx-auto px-4 py-16 sm:py-20 text-center">
          <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center mx-auto mb-6 shadow-lg shadow-amber-500/25 animate-float">
            <span className="text-2xl">✉️</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            No te pierdas ningún consejo financiero
          </h2>
          <p className="mt-4 text-emerald-100/70 max-w-lg mx-auto">
            Suscríbete a nuestra newsletter semanal y recibe las mejores guías de inversión y ahorro directamente en tu correo.
          </p>
          <NewsletterForm className="mt-8 max-w-md mx-auto" />
          <p className="mt-4 text-emerald-200/40 text-xs">Sin spam. Cancela cuando quieras. +5.000 suscriptores.</p>
        </div>
      </section>
    </>
  );
}

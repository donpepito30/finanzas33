import ArticleCard from '@/components/ArticleCard';
import NewsletterForm from '@/components/NewsletterForm';
import { articles, categories } from '@/lib/articles';

export default function Home() {
  const allArticles = articles;

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 25% 50%, rgba(255,255,255,0.2) 0%, transparent 50%), radial-gradient(circle at 75% 30%, rgba(255,255,255,0.15) 0%, transparent 50%)',
          }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600/50 backdrop-blur-sm border border-emerald-400/30 rounded-full text-emerald-100 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Guías actualizadas para 2026
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white leading-tight tracking-tight">
              Descubre cómo hacer{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-200">
                crecer tu dinero
              </span>{' '}
              en 2026
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-emerald-100/90 leading-relaxed max-w-2xl mx-auto">
              Guías prácticas de inversión, ahorro, criptomonedas y finanzas personales escritas por expertos. 
              Toma el control de tu futuro financiero con contenido que de verdad funciona.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#articulos"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-emerald-700 font-bold rounded-xl hover:bg-emerald-50 shadow-xl shadow-black/10 transition-all duration-200 text-sm"
              >
                Explorar Artículos
              </a>
              <a
                href="#newsletter"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-emerald-600/50 backdrop-blur-sm text-white font-bold rounded-xl border border-emerald-400/30 hover:bg-emerald-600/70 transition-all duration-200 text-sm"
              >
                Newsletter Gratuita
              </a>
            </div>
            {/* Trust indicators */}
            <div className="mt-12 flex flex-wrap justify-center gap-6 text-emerald-200/70 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-lg">📚</span>
                <span>20+ Guías Expertas</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">🔒</span>
                <span>100% Gratuito</span>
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <a
              key={cat}
              href={`/?categoria=${encodeURIComponent(cat)}`}
              className="px-5 py-2.5 glass-card rounded-xl text-sm font-medium text-slate-600 hover:text-emerald-700 hover:border-emerald-300 transition-all duration-200"
            >
              {cat}
            </a>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section id="articulos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Últimos Artículos
          </h2>
          <p className="mt-3 text-slate-500 max-w-xl mx-auto">
            Contenido actualizado sobre inversión, ahorro, mercados y criptomonedas para que tomes las mejores decisiones financieras.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {allArticles.map((article, index) => (
            <ArticleCard key={article.slug} article={article} index={index} />
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section id="newsletter" className="bg-gradient-to-br from-emerald-600 to-emerald-800 py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            No te pierdas ningún consejo financiero
          </h2>
          <p className="mt-4 text-emerald-100/90">
            Suscríbete a nuestra newsletter semanal y recibe las mejores guías de inversión y ahorro directamente en tu correo.
          </p>
          <NewsletterForm className="mt-8 max-w-md mx-auto" />
          <p className="mt-4 text-emerald-300 text-xs">Sin spam. Cancela cuando quieras. +5.000 suscriptores.</p>
        </div>
      </section>
    </>
  );
}

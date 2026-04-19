import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Clock, Calendar, ChevronRight, ArrowLeft, User } from 'lucide-react';
import { articles, getArticleBySlug, getRelatedArticles } from '@/lib/articles';
import Sidebar from '@/components/Sidebar';
import AdBanner from '@/components/AdBanner';

const articleImages = [
  '/images/article-1.jpg',
  '/images/article-2.jpg',
  '/images/article-3.jpg',
  '/images/article-4.jpg',
  '/images/article-5.jpg',
  '/images/article-6.jpg',
];

function getArticleImage(slug: string): string {
  const index = articles.findIndex(a => a.slug === slug);
  return articleImages[(index % articleImages.length)];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: 'Artículo no encontrado' };

  return {
    title: article.title,
    description: article.metaDescription,
    keywords: [article.keyword, 'finanzas personales', 'inversión', 'ahorro', 'educación financiera'],
    openGraph: {
      title: article.title,
      description: article.metaDescription,
      type: 'article',
      publishedTime: article.date,
      authors: ['Carlos Mendoza'],
      tags: [article.category, article.keyword],
      locale: 'es_ES',
      images: [{ url: getArticleImage(slug), width: 1344, height: 768 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.metaDescription,
    },
  };
}

export default async function BlogArticle({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const relatedArticles = getRelatedArticles(article.slug, article.category, 3);
  const imageUrl = getArticleImage(slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    author: {
      '@type': 'Person',
      name: 'Carlos Mendoza',
      jobTitle: 'Analista Financiero',
      url: 'https://finanzasclarashoy.com/#author',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Finanzas Claras Hoy',
      url: 'https://finanzasclarashoy.com',
      logo: { '@type': 'ImageObject', url: 'https://finanzasclarashoy.com/images/logo.png' },
    },
    datePublished: article.date,
    dateModified: article.date,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://finanzasclarashoy.com/blog/${article.slug}` },
    image: `https://finanzasclarashoy.com${imageUrl}`,
    keywords: article.keyword,
    articleSection: article.category,
    inLanguage: 'es',
    wordCount: article.content.replace(/<[^>]*>/g, '').split(/\s+/).length,
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://finanzasclarashoy.com' },
      { '@type': 'ListItem', position: 2, name: article.category, item: `https://finanzasclarashoy.com/?categoria=${encodeURIComponent(article.category)}` },
      { '@type': 'ListItem', position: 3, name: article.title, item: `https://finanzasclarashoy.com/blog/${article.slug}` },
    ],
  };

  const categoryStyles: Record<string, { bg: string; text: string }> = {
    'Inversión': { bg: 'bg-emerald-100', text: 'text-emerald-800' },
    'Ahorro': { bg: 'bg-amber-100', text: 'text-amber-800' },
    'Mercados': { bg: 'bg-blue-100', text: 'text-blue-800' },
    'Crypto': { bg: 'bg-purple-100', text: 'text-purple-800' },
  };
  const style = categoryStyles[article.category] || { bg: 'bg-slate-100', text: 'text-slate-800' };

  // Split content into paragraphs to insert ads between H2 sections
  const contentParts = article.content.split(/(?=<h2)/);
  const midpoint = Math.floor(contentParts.length / 2);
  const contentTop = contentParts.slice(0, midpoint).join('');
  const contentBottom = contentParts.slice(midpoint).join('');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* ═══ AD ZONE: Top banner on article page ═══ */}
      <AdBanner format="leaderboard" slot="article-top" className="max-w-7xl mx-auto px-4 pt-4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-1.5 text-sm text-slate-600 flex-wrap">
            <li><Link href="/" className="hover:text-emerald-700 transition-colors">Inicio</Link></li>
            <li><ChevronRight className="w-3.5 h-3.5" /></li>
            <li><Link href={`/?categoria=${encodeURIComponent(article.category)}`} className="hover:text-emerald-700 transition-colors">{article.category}</Link></li>
            <li><ChevronRight className="w-3.5 h-3.5" /></li>
            <li className="text-slate-800 font-medium truncate max-w-[200px] sm:max-w-xs" aria-current="page">{article.title}</li>
          </ol>
        </nav>

        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-emerald-700 transition-colors mb-8 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Volver al inicio
        </Link>

        {/* Article Hero Image */}
        <div className="relative rounded-2xl overflow-hidden aspect-[21/9] mb-10 shadow-xl">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${imageUrl})` }} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
            <span className={`inline-block px-3 py-1 rounded-lg text-xs font-bold ${style.bg} ${style.text} mb-3`}>
              {article.category}
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight max-w-4xl">
              {article.title}
            </h1>
          </div>
        </div>

        {/* Meta bar with E-E-A-T signals */}
        <div className="flex flex-wrap items-center gap-4 mb-8 pb-8 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl gradient-emerald-navy flex items-center justify-center shadow-md">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-slate-900 font-semibold text-sm">Carlos Mendoza</p>
              <p className="text-slate-600 text-xs">Analista Financiero · CFA · 15+ años de experiencia</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600 text-sm">
            <Calendar className="w-4 h-4" />
            {new Date(article.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
          <div className="flex items-center gap-1.5 text-slate-600 text-sm">
            <Clock className="w-4 h-4" />
            {article.readTime}
          </div>
        </div>

        {/* Content + Sidebar with Ad Zones */}
        <div className="flex flex-col lg:flex-row gap-10">
          <article className="flex-1 min-w-0">
            {/* First half of content */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 prose-article border border-slate-100 shadow-sm" dangerouslySetInnerHTML={{ __html: contentTop }} />

            {/* ═══ AD ZONE: In-article rectangle (between content sections) ═══ */}
            <AdBanner format="rectangle" slot="article-mid-content" className="my-8" />

            {/* Second half of content */}
            {contentBottom && (
              <div className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 prose-article border border-slate-100 shadow-sm" dangerouslySetInnerHTML={{ __html: contentBottom }} />
            )}

            {/* ═══ AD ZONE: Below article content ═══ */}
            <AdBanner format="in-feed" slot="article-bottom" className="mt-8 mb-10" />

            {/* Related Articles Bottom */}
            {relatedArticles.length > 0 && (
              <div className="mb-10 bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
                  <span className="w-6 h-0.5 gradient-accent rounded-full" />
                  Te puede interesar
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedArticles.map((related) => (
                    <Link key={related.slug} href={`/blog/${related.slug}`} className="group block">
                      <div className="p-4 rounded-xl hover:bg-emerald-50 transition-all duration-200 border border-slate-100 hover:border-emerald-200">
                        <h4 className="text-sm font-semibold text-slate-800 group-hover:text-emerald-800 transition-colors line-clamp-2 leading-snug">{related.title}</h4>
                        <p className="text-xs text-slate-600 mt-2">{related.readTime}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Sidebar with sticky ad */}
          <div className="w-full lg:w-80 xl:w-96 shrink-0">
            <div className="lg:sticky lg:top-24 space-y-6">
              {/* Sidebar content */}
              <Sidebar article={article} relatedArticles={relatedArticles} />

              {/* ═══ AD ZONE: Sidebar sticky rectangle ═══ */}
              <AdBanner format="rectangle" slot="article-sidebar" sticky />
            </div>
          </div>
        </div>
      </div>

      {/* ═══ AD ZONE: Bottom leaderboard after article ═══ */}
      <AdBanner format="leaderboard" slot="article-bottom-leaderboard" className="max-w-7xl mx-auto px-4 py-8" />
    </>
  );
}

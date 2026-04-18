import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Clock, Calendar, ChevronRight, ArrowLeft } from 'lucide-react';
import { articles, getArticleBySlug, getRelatedArticles } from '@/lib/articles';
import Sidebar from '@/components/Sidebar';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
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

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles(article.slug, article.category, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    author: {
      '@type': 'Person',
      name: 'Carlos Mendoza',
      jobTitle: 'Analista Financiero',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Finanzas Claras Hoy',
      logo: {
        '@type': 'ImageObject',
        url: 'https://finanzasclarashoy.com/images/logo.svg',
      },
    },
    datePublished: article.date,
    dateModified: article.date,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://finanzasclarashoy.com/blog/${article.slug}`,
    },
    image: `https://finanzasclarashoy.com/images/article-1.jpg`,
    keywords: article.keyword,
    articleSection: article.category,
    inLanguage: 'es',
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: 'https://finanzasclarashoy.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: article.category,
        item: `https://finanzasclarashoy.com/?categoria=${article.category}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: `https://finanzasclarashoy.com/blog/${article.slug}`,
      },
    ],
  };

  const categoryColors: Record<string, string> = {
    'Inversión': 'bg-emerald-100 text-emerald-700',
    'Ahorro': 'bg-amber-100 text-amber-700',
    'Mercados': 'bg-blue-100 text-blue-700',
    'Crypto': 'bg-purple-100 text-purple-700',
  };
  const colorClass = categoryColors[article.category] || 'bg-slate-100 text-slate-700';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-sm text-slate-500 flex-wrap">
            <li>
              <Link href="/" className="hover:text-emerald-600 transition-colors">Inicio</Link>
            </li>
            <li><ChevronRight className="w-4 h-4" /></li>
            <li>
              <Link
                href={`/?categoria=${encodeURIComponent(article.category)}`}
                className="hover:text-emerald-600 transition-colors"
              >
                {article.category}
              </Link>
            </li>
            <li><ChevronRight className="w-4 h-4" /></li>
            <li className="text-slate-700 font-medium truncate max-w-xs" aria-current="page">
              {article.title}
            </li>
          </ol>
        </nav>

        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-emerald-600 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </Link>

        {/* Article Header */}
        <header className="mb-10">
          <span className={`inline-block px-3 py-1 rounded-lg text-xs font-semibold ${colorClass} mb-4`}>
            {article.category}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
            {article.title}
          </h1>
          <p className="mt-4 text-lg text-slate-500 max-w-3xl">
            {article.metaDescription}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                <span className="text-white text-xs font-bold">CM</span>
              </div>
              <div>
                <span className="text-slate-700 font-medium">Carlos Mendoza</span>
                <span className="text-slate-400"> · Analista Financiero</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {new Date(article.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {article.readTime}
            </div>
          </div>
        </header>

        {/* Content + Sidebar */}
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Article Content */}
          <article className="flex-1 min-w-0">
            <div
              className="glass-card rounded-2xl p-6 sm:p-8 lg:p-10 prose-article"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </article>

          {/* Sidebar */}
          <div className="w-full lg:w-80 xl:w-96 shrink-0">
            <Sidebar article={article} relatedArticles={relatedArticles} />
          </div>
        </div>
      </div>
    </>
  );
}

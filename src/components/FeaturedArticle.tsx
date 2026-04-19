import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import type { Article } from '@/lib/articles';

const articleImages = [
  '/images/article-1.jpg',
  '/images/article-2.jpg',
  '/images/article-3.jpg',
  '/images/article-4.jpg',
  '/images/article-5.jpg',
  '/images/article-6.jpg',
];

const categoryStyles: Record<string, { bg: string; text: string; border: string }> = {
  'Inversión': { bg: 'bg-emerald-100', text: 'text-emerald-800', border: 'border-emerald-300' },
  'Ahorro': { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-300' },
  'Mercados': { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-300' },
  'Crypto': { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-300' },
};

// Featured hero article - large format
export default function FeaturedArticle({ article, index }: { article: Article; index: number }) {
  const imageUrl = articleImages[index % articleImages.length];
  const style = categoryStyles[article.category] || { bg: 'bg-slate-100', text: 'text-slate-800', border: 'border-slate-300' };

  return (
    <Link href={`/blog/${article.slug}`} className="group block">
      <article className="relative rounded-2xl overflow-hidden h-full min-h-[420px] sm:min-h-[480px] cursor-pointer">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 lg:p-10">
          <div className="max-w-2xl">
            <span className={`inline-block px-3 py-1 rounded-lg text-xs font-bold ${style.bg} ${style.text} border ${style.border} mb-3 w-fit`}>
              {article.category}
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-tight mb-3 group-hover:text-emerald-100 transition-colors duration-200">
              {article.title}
            </h2>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed line-clamp-2 mb-4 hidden sm:block">
              {article.metaDescription}
            </p>
            <div className="flex items-center gap-4 text-white/70 text-sm">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {article.readTime}
              </div>
              <span className="inline-flex items-center gap-1.5 text-emerald-300 font-semibold group-hover:gap-2.5 transition-all duration-200">
                Leer artículo
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}

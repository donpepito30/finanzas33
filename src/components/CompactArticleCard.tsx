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

// Compact horizontal card for category sections
export default function CompactArticleCard({ article, index }: { article: Article; index: number }) {
  const imageUrl = articleImages[index % articleImages.length];
  const style = categoryStyles[article.category] || { bg: 'bg-slate-100', text: 'text-slate-800', border: 'border-slate-300' };

  return (
    <Link href={`/blog/${article.slug}`} className="group block">
      <article className="flex gap-4 p-3 rounded-xl hover:bg-slate-50 transition-all duration-200 border border-transparent hover:border-slate-200">
        {/* Thumbnail */}
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
            style={{ backgroundImage: `url(${imageUrl})` }}
          />
        </div>
        {/* Content */}
        <div className="flex-1 min-w-0 flex flex-col justify-center">
          <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold ${style.bg} ${style.text} border ${style.border} w-fit mb-1.5`}>
            {article.category}
          </span>
          <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2 group-hover:text-emerald-800 transition-colors">
            {article.title}
          </h3>
          <div className="flex items-center gap-2 text-slate-500 text-xs mt-1.5">
            <Clock className="w-3 h-3" />
            {article.readTime}
          </div>
        </div>
        {/* Arrow */}
        <div className="hidden sm:flex items-center self-center pr-1">
          <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all duration-200" />
        </div>
      </article>
    </Link>
  );
}

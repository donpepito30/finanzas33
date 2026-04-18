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
  'Inversión': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  'Ahorro': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  'Mercados': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  'Crypto': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
};

export default function ArticleCard({ article, index }: { article: Article; index: number }) {
  const imageUrl = articleImages[index % articleImages.length];
  const style = categoryStyles[article.category] || { bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-200' };

  return (
    <Link href={`/blog/${article.slug}`} className="group block">
      <article className="glass-card-premium rounded-2xl overflow-hidden h-full transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/8 hover:-translate-y-1.5 gradient-card-shine">
        <div className="relative overflow-hidden aspect-[16/10]">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{ backgroundImage: `url(${imageUrl})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute top-3 left-3">
            <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${style.bg} ${style.text} border ${style.border} backdrop-blur-sm`}>
              {article.category}
            </span>
          </div>
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-white/90 text-xs bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-lg">
              <Clock className="w-3 h-3" />
              {article.readTime}
            </div>
            <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
              <ArrowRight className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
        <div className="p-5">
          <h2 className="font-bold text-slate-900 text-[15px] leading-snug line-clamp-2 group-hover:text-emerald-700 transition-colors duration-200">
            {article.title}
          </h2>
          <p className="mt-2.5 text-slate-500 text-sm leading-relaxed line-clamp-2">
            {article.metaDescription}
          </p>
          <div className="mt-4 flex items-center text-emerald-600 text-sm font-semibold">
            <span className="gradient-text-emerald">Leer artículo</span>
            <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-300 group-hover:translate-x-2" />
          </div>
        </div>
      </article>
    </Link>
  );
}

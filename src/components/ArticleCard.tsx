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

const categoryColors: Record<string, string> = {
  'Inversión': 'bg-emerald-100 text-emerald-700',
  'Ahorro': 'bg-amber-100 text-amber-700',
  'Mercados': 'bg-blue-100 text-blue-700',
  'Crypto': 'bg-purple-100 text-purple-700',
};

export default function ArticleCard({ article, index }: { article: Article; index: number }) {
  const imageUrl = articleImages[index % articleImages.length];
  const colorClass = categoryColors[article.category] || 'bg-slate-100 text-slate-700';

  return (
    <Link href={`/blog/${article.slug}`} className="group block">
      <article className="glass-card rounded-2xl overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1">
        <div className="relative overflow-hidden aspect-[16/10]">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
            style={{ backgroundImage: `url(${imageUrl})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute top-3 left-3">
            <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${colorClass}`}>
              {article.category}
            </span>
          </div>
          <div className="absolute bottom-3 right-3 flex items-center gap-1 text-white/90 text-xs bg-black/30 backdrop-blur-sm px-2 py-1 rounded-lg">
            <Clock className="w-3 h-3" />
            {article.readTime}
          </div>
        </div>
        <div className="p-5">
          <h2 className="font-bold text-slate-900 text-lg leading-snug line-clamp-2 group-hover:text-emerald-700 transition-colors duration-200">
            {article.title}
          </h2>
          <p className="mt-2 text-slate-500 text-sm leading-relaxed line-clamp-3">
            {article.metaDescription}
          </p>
          <div className="mt-4 flex items-center text-emerald-600 text-sm font-semibold group-hover:gap-2 transition-all duration-200">
            Leer más
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </div>
        </div>
      </article>
    </Link>
  );
}

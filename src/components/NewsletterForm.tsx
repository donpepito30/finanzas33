'use client';

export default function NewsletterForm({ className = '' }: { className?: string }) {
  return (
    <form className={className} onSubmit={(e) => e.preventDefault()}>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          placeholder="tu@email.com"
          required
          className="flex-1 px-4 py-3.5 rounded-xl border-2 border-white/30 bg-white/15 backdrop-blur-sm focus:ring-2 focus:ring-amber-400 focus:border-white/50 outline-none text-sm text-white placeholder-emerald-100/60"
          aria-label="Email"
        />
        <button
          type="submit"
          className="px-6 py-3.5 bg-white text-emerald-800 font-bold rounded-xl hover:bg-amber-50 transition-colors text-sm whitespace-nowrap shadow-md"
        >
          Suscribirme
        </button>
      </div>
    </form>
  );
}

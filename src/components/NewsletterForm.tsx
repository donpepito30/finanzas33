'use client';

export default function NewsletterForm({ className = '' }: { className?: string }) {
  return (
    <form className={className} onSubmit={(e) => e.preventDefault()}>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          placeholder="tu@email.com"
          required
          className="flex-1 px-4 py-3 rounded-xl border-0 focus:ring-2 focus:ring-emerald-300 outline-none text-sm text-slate-900"
          aria-label="Email"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-white text-emerald-700 font-bold rounded-xl hover:bg-emerald-50 transition-colors text-sm whitespace-nowrap"
        >
          Suscribirme
        </button>
      </div>
    </form>
  );
}

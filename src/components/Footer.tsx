import Link from 'next/link';
import { TrendingUp, Twitter, Linkedin, Instagram, Youtube, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Gradient top border */}
      <div className="h-1 w-full gradient-accent" />

      <div className="gradient-hero text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center gap-2.5 mb-5">
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-emerald-500/20">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-extrabold tracking-tight leading-none">
                    <span className="text-emerald-300">Finanzas</span>
                    <span className="text-blue-200">Claras</span>
                  </span>
                  <span className="text-[10px] font-semibold tracking-widest uppercase text-amber-300 leading-none mt-0.5">Hoy</span>
                </div>
              </Link>
              <p className="text-emerald-100/70 text-sm leading-relaxed">
                Tu fuente de confianza para educación financiera, inversión y ahorro. Contenido experto para tomar mejores decisiones con tu dinero.
              </p>
              <div className="flex gap-3 mt-6">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Categorías */}
            <div>
              <h4 className="text-white font-bold mb-5 flex items-center gap-2">
                <span className="w-8 h-0.5 gradient-accent rounded-full" />
                Categorías
              </h4>
              <ul className="space-y-3">
                <li><Link href="/?categoria=Inversión" className="text-emerald-100/70 hover:text-white text-sm transition-colors duration-200 hover:translate-x-1 inline-block">Inversión</Link></li>
                <li><Link href="/?categoria=Ahorro" className="text-emerald-100/70 hover:text-white text-sm transition-colors duration-200 hover:translate-x-1 inline-block">Ahorro</Link></li>
                <li><Link href="/?categoria=Mercados" className="text-emerald-100/70 hover:text-white text-sm transition-colors duration-200 hover:translate-x-1 inline-block">Mercados</Link></li>
                <li><Link href="/?categoria=Crypto" className="text-emerald-100/70 hover:text-white text-sm transition-colors duration-200 hover:translate-x-1 inline-block">Crypto</Link></li>
                <li><Link href="/calculadoras" className="text-amber-300/80 hover:text-amber-200 text-sm transition-colors duration-200 hover:translate-x-1 inline-block flex items-center gap-1"><span className="w-1 h-1 rounded-full bg-amber-400" /> Calculadoras Financieras</Link></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-white font-bold mb-5 flex items-center gap-2">
                <span className="w-8 h-0.5 gradient-accent rounded-full" />
                Legal
              </h4>
              <ul className="space-y-3">
                <li><Link href="/privacidad" className="text-emerald-100/70 hover:text-white text-sm transition-colors duration-200 hover:translate-x-1 inline-block">Política de Privacidad</Link></li>
                <li><Link href="/aviso-legal" className="text-emerald-100/70 hover:text-white text-sm transition-colors duration-200 hover:translate-x-1 inline-block">Aviso Legal</Link></li>
                <li><Link href="/cookies" className="text-emerald-100/70 hover:text-white text-sm transition-colors duration-200 hover:translate-x-1 inline-block">Política de Cookies</Link></li>
                <li><Link href="/contacto" className="text-emerald-100/70 hover:text-white text-sm transition-colors duration-200 hover:translate-x-1 inline-block">Contacto</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-white font-bold mb-5 flex items-center gap-2">
                <span className="w-8 h-0.5 gradient-accent rounded-full" />
                Contacto
              </h4>
              <div className="space-y-3">
                <a href="mailto:info@finanzasclarashoy.com" className="flex items-center gap-2.5 text-emerald-100/70 hover:text-white text-sm transition-colors">
                  <Mail className="w-4 h-4 text-amber-400" />
                  info@finanzasclarashoy.com
                </a>
                <div className="flex items-start gap-2.5 text-emerald-100/70 text-sm">
                  <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  Madrid, España
                </div>
              </div>
            </div>
          </div>

          {/* Disclaimer & Copyright */}
          <div className="border-t border-white/10 mt-12 pt-8">
            <p className="text-emerald-200/50 text-xs leading-relaxed mb-4">
              <strong className="text-emerald-200/70">Aviso importante:</strong> La información contenida en este sitio web tiene fines puramente educativos e informativos y no constituye asesoramiento financiero, fiscal o legal. Las inversiones conllevan riesgos y el valor de tu inversión puede subir o bajar. Consulta siempre con un profesional cualificado antes de tomar decisiones financieras importantes.
            </p>
            <div className="flex flex-col sm:flex-row justify-between items-center gap-2">
              <p className="text-emerald-200/40 text-xs">
                © {new Date().getFullYear()} Finanzas Claras Hoy. Todos los derechos reservados.
              </p>
              <p className="text-emerald-200/30 text-xs">
                Hecho con ❤️ para tu futuro financiero
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

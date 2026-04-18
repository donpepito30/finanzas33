import Link from 'next/link';
import { TrendingUp, Twitter, Linkedin, Instagram, Youtube, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-emerald-900 text-emerald-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Finanzas<span className="text-emerald-400">Claras</span>
              </span>
            </Link>
            <p className="text-emerald-300 text-sm leading-relaxed">
              Tu fuente de confianza para educación financiera, inversión y ahorro. Contenido experto para tomar mejores decisiones con tu dinero.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold mb-4">Categorías</h4>
            <ul className="space-y-2">
              <li><Link href="/?categoria=Inversión" className="text-emerald-300 hover:text-white text-sm transition-colors">Inversión</Link></li>
              <li><Link href="/?categoria=Ahorro" className="text-emerald-300 hover:text-white text-sm transition-colors">Ahorro</Link></li>
              <li><Link href="/?categoria=Mercados" className="text-emerald-300 hover:text-white text-sm transition-colors">Mercados</Link></li>
              <li><Link href="/?categoria=Crypto" className="text-emerald-300 hover:text-white text-sm transition-colors">Crypto</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-emerald-300 hover:text-white text-sm transition-colors">Política de Privacidad</Link></li>
              <li><Link href="#" className="text-emerald-300 hover:text-white text-sm transition-colors">Aviso Legal</Link></li>
              <li><Link href="#" className="text-emerald-300 hover:text-white text-sm transition-colors">Política de Cookies</Link></li>
              <li><Link href="#" className="text-emerald-300 hover:text-white text-sm transition-colors">Contacto</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold mb-4">Síguenos</h4>
            <div className="flex gap-3">
              <a href="#" aria-label="Twitter" className="w-10 h-10 rounded-xl bg-emerald-800 hover:bg-emerald-700 flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" aria-label="LinkedIn" className="w-10 h-10 rounded-xl bg-emerald-800 hover:bg-emerald-700 flex items-center justify-center transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-xl bg-emerald-800 hover:bg-emerald-700 flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" aria-label="YouTube" className="w-10 h-10 rounded-xl bg-emerald-800 hover:bg-emerald-700 flex items-center justify-center transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            <div className="mt-4">
              <p className="text-emerald-400 text-sm font-medium mb-2">Contacto</p>
              <a href="mailto:info@finanzasclarashoy.com" className="text-emerald-300 hover:text-white text-sm transition-colors inline-flex items-center gap-1.5">
                <Mail className="w-4 h-4" />
                info@finanzasclarashoy.com
              </a>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="border-t border-emerald-800 mt-10 pt-8">
          <p className="text-emerald-400 text-xs leading-relaxed mb-4">
            <strong>Aviso importante:</strong> La información contenida en este sitio web tiene fines puramente educativos e informativos y no constituye asesoramiento financiero, fiscal o legal. 
            Las inversiones conllevan riesgos y el valor de tu inversión puede subir o bajar. Consulta siempre con un profesional cualificado antes de tomar decisiones financieras importantes.
          </p>
          <p className="text-emerald-500 text-xs">
            © {new Date().getFullYear()} Finanzas Claras Hoy. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

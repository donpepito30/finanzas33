import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Política de Privacidad',
  description: 'Política de privacidad de Finanzas Claras Hoy. Información sobre cómo recopilamos, usamos y protegemos tus datos personales.',
};

export default function Privacidad() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-emerald-700 transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Volver al inicio
      </Link>
      <article className="bg-white border border-slate-100 shadow-sm rounded-2xl p-8 sm:p-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-8">Política de Privacidad</h1>
        <p className="text-slate-600 mb-6">Última actualización: Abril 2026</p>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">1. Responsable del Tratamiento</h2>
        <p className="text-slate-600 leading-relaxed mb-4">El responsable del tratamiento de los datos personales es Finanzas Claras Hoy, con domicilio en Madrid, España, y correo electrónico: privacidad@finanzasclarashoy.com. Este sitio web tiene carácter puramente informativo y educativo en materia de finanzas personales.</p>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">2. Datos que Recopilamos</h2>
        <p className="text-slate-600 leading-relaxed mb-2">Recopilamos los siguientes tipos de datos personales:</p>
        <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
          <li><strong>Datos de navegación:</strong> dirección IP, tipo de navegador, páginas visitadas, tiempo de permanencia, fuente de tráfico y otros datos analíticos anónimos proporcionados por Google Analytics.</li>
          <li><strong>Datos de suscripción:</strong> dirección de correo electrónico facilitada voluntariamente al suscribirse a la newsletter.</li>
          <li><strong>Cookies:</strong> utilizamos cookies propias y de terceros para mejorar la experiencia de navegación y analizar el uso del sitio web.</li>
        </ul>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">3. Finalidad del Tratamiento</h2>
        <p className="text-slate-600 leading-relaxed mb-4">Los datos personales que recopilamos se utilizan para las siguientes finalidades: gestionar la suscripción a la newsletter y enviar comunicaciones periódicas con contenido de valor sobre finanzas personales; analizar el uso del sitio web para mejorar la experiencia del usuario y el contenido ofrecido; y cumplir con obligaciones legales aplicables.</p>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">4. Base Legal del Tratamiento</h2>
        <p className="text-slate-600 leading-relaxed mb-4">El tratamiento de los datos se basa en el consentimiento del usuario (art. 6.1.a RGPD) para la suscripción a la newsletter; en el interés legítimo del responsable (art. 6.1.f RGPD) para el análisis de la navegación; y en obligaciones legales (art. 6.1.c RGPD) cuando proceda.</p>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">5. Derechos del Usuario</h2>
        <p className="text-slate-600 leading-relaxed mb-2">Puedes ejercer los siguientes derechos sobre tus datos personales:</p>
        <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
          <li><strong>Acceso:</strong> solicitar información sobre los datos que tenemos sobre ti.</li>
          <li><strong>Rectificación:</strong> corregir datos inexactos o incompletos.</li>
          <li><strong>Supresión:</strong> solicitar la eliminación de tus datos personales.</li>
          <li><strong>Oposición:</strong> oponerte al tratamiento de tus datos en determinadas circunstancias.</li>
          <li><strong>Portabilidad:</strong> recibir tus datos en formato estructurado y de uso común.</li>
        </ul>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">6. Contacto</h2>
        <p className="text-slate-600 leading-relaxed">Para ejercer tus derechos o cualquier consulta relacionada con esta política de privacidad, puedes contactarnos en <strong>privacidad@finanzasclarashoy.com</strong>. Resolveremos tu solicitud en un plazo máximo de 30 días según lo establecido por el RGPD.</p>
      </article>
    </div>
  );
}

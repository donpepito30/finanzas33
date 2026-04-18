import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Aviso Legal',
  description: 'Aviso legal de Finanzas Claras Hoy. Información sobre la identidad del titular, propiedad intelectual y exención de responsabilidad.',
};

export default function AvisoLegal() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-emerald-700 transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Volver al inicio
      </Link>
      <article className="bg-white border border-slate-100 shadow-sm rounded-2xl p-8 sm:p-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-8">Aviso Legal</h1>
        <p className="text-slate-600 mb-6">Última actualización: Abril 2026</p>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">1. Identidad del Titular</h2>
        <p className="text-slate-600 leading-relaxed mb-4">En cumplimiento del deber de información recogido en el artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico, se identifican los datos del titular de este sitio web:</p>
        <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
          <li><strong>Denominación:</strong> Finanzas Claras Hoy</li>
          <li><strong>Domicilio:</strong> Madrid, España</li>
          <li><strong>Correo electrónico:</strong> info@finanzasclarashoy.com</li>
          <li><strong>Sitio web:</strong> finanzasclarashoy.com</li>
        </ul>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">2. Objeto del Sitio Web</h2>
        <p className="text-slate-600 leading-relaxed mb-4">Finanzas Claras Hoy es un sitio web con carácter exclusivamente informativo y educativo en materia de finanzas personales, inversión y ahorro. Todo el contenido publicado en este sitio tiene un propósito divulgativo y no constituye asesoramiento financiero, fiscal, legal ni de inversión personalizado.</p>
        <p className="text-slate-600 leading-relaxed mb-4">Las opiniones expresadas en los artículos son de carácter general y no deben interpretarse como recomendaciones de compra, venta o retención de ningún instrumento financiero. Antes de tomar cualquier decisión financiera, recomendamos consultar con un profesional cualificado y certificado.</p>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">3. Propiedad Intelectual e Industrial</h2>
        <p className="text-slate-600 leading-relaxed mb-4">Todos los contenidos del sitio web, incluyendo但不限于 textos, fotografías, gráficos, imágenes, iconos, tecnología, software, enlaces y demás contenidos audiovisuales o sonoros, así como su diseño gráfico y códigos fuente, son propiedad intelectual de Finanzas Claras Hoy o de terceros que han autorizado su uso, sin que puedan entenderse cedidos al usuario ninguno de los derechos de explotación sobre los mismos.</p>
        <p className="text-slate-600 leading-relaxed mb-4">Queda prohibida la reproducción, distribución, comunicación pública, transformación o cualquier otra actividad que se pueda realizar con los contenidos de esta web sin autorización expresa por escrito de Finanzas Claras Hoy, de conformidad con la legislación vigente en materia de propiedad intelectual.</p>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">4. Exención de Responsabilidad</h2>
        <p className="text-slate-600 leading-relaxed mb-4">Finanzas Claras Hoy no se hace responsable de los posibles daños y perjuicios que puedan derivarse del uso de la información publicada en este sitio web. Los contenidos se ofrecen de buena fe y se actualizan periódicamente, pero no se garantiza su exactitud, exhaustividad ni vigencia en cada momento.</p>
        <p className="text-slate-600 leading-relaxed mb-4">Las decisiones financieras basadas en la información de este sitio son responsabilidad exclusiva del usuario. Los mercados financieros conllevan riesgos inherentes, y la rentabilidad pasada no garantiza resultados futuros. Finanzas Claras Hoy no asume ninguna responsabilidad por las pérdidas económicas que pudieran derivarse del uso de la información aquí publicada.</p>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">5. Enlaces a Terceros</h2>
        <p className="text-slate-600 leading-relaxed mb-4">Este sitio web puede contener enlaces a sitios web de terceros. Finanzas Claras Hoy no se responsabiliza del contenido, las políticas de privacidad ni las prácticas de dichos sitios web externos. La inclusión de enlaces no implica ni aval ni recomendación de los productos o servicios ofertados por terceros.</p>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">6. Legislación Aplicable</h2>
        <p className="text-slate-600 leading-relaxed mb-4">Las presentes condiciones se rigen por la legislación española. Para la resolución de cualquier controversia que pudiera surgir, las partes se someterán a los Juzgados y Tribunales del domicilio del titular, con renuncia expresa a cualquier otro fuero que pudiera corresponderles.</p>
        <p className="text-slate-600 leading-relaxed">En caso de que cualquier cláusula del presente aviso legal fuera declarada nula, las demás cláusulas seguirán vigentes y se interpretarán de acuerdo con lo establecido en la legislación aplicable.</p>
      </article>
    </div>
  );
}

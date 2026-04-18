import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Política de Cookies',
  description: 'Política de cookies de Finanzas Claras Hoy. Información sobre las cookies que utilizamos y cómo gestionarlas.',
};

export default function Cookies() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-emerald-700 transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Volver al inicio
      </Link>
      <article className="bg-white border border-slate-100 shadow-sm rounded-2xl p-8 sm:p-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-8">Política de Cookies</h1>
        <p className="text-slate-600 mb-6">Última actualización: Abril 2026</p>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">1. ¿Qué son las Cookies?</h2>
        <p className="text-slate-600 leading-relaxed mb-4">Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo (ordenador, tablet o móvil) cuando visitas un sitio web. Permiten que el sitio recuerde tus acciones y preferencias durante un período de tiempo, de modo que no tengas que volver a configurarlos cada vez que visites el sitio o navegues entre sus páginas.</p>
        <p className="text-slate-600 leading-relaxed mb-4">Las cookies son esenciales para el funcionamiento de Internet, ya que ayudan a proporcionar una mejor experiencia de usuario. En ningún caso las cookies que utilizamos pueden dañar tu equipo.</p>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">2. Tipos de Cookies que Utilizamos</h2>

        <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">2.1. Cookies Técnicas (Necesarias)</h3>
        <p className="text-slate-600 leading-relaxed mb-4">Son aquellas necesarias para el funcionamiento y la navegación por el sitio web. Permiten identificar la sesión, acceder a zonas de acceso restringido, recordar elementos que conforman un pedido, realizar el proceso de compra de un pedido, utilizar elementos de seguridad durante la navegación y almacenar contenidos para la difusión de vídeos o sonido. Estas cookies no se pueden desactivar ya que sin ellas el sitio web no funcionaría correctamente.</p>

        <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">2.2. Cookies Analíticas</h3>
        <p className="text-slate-600 leading-relaxed mb-4">Utilizamos cookies analíticas para comprender cómo los visitantes interactúan con nuestro sitio web. Estas cookies nos ayudan a recopilar información sobre métricas como el número de visitantes, la tasa de rebote, la fuente de tráfico y el contenido más visitado. Toda esta información se recopila de forma anónima y agregada.</p>

        <h3 className="text-lg font-semibold text-slate-800 mt-6 mb-3">2.3. Cookies Publicitarias</h3>
        <p className="text-slate-600 leading-relaxed mb-4">Estas cookies se utilizan para mostrar publicidad relevante para el usuario y medir la efectividad de las campañas publicitarias. Pueden ser establecidas por nosotros o por terceros a través de nuestro sitio. Nos ayudan a presentar anuncios que sean relevantes para tus intereses y a limitar el número de veces que ves un anuncio.</p>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">3. Cookies de Terceros</h2>
        <p className="text-slate-600 leading-relaxed mb-4">Nuestro sitio web utiliza servicios de terceros que pueden instalar cookies en tu navegador. A continuación, detallamos los principales servicios utilizados:</p>

        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-emerald-700 text-white">
                <th className="px-4 py-3 font-semibold rounded-tl-lg">Servicio</th>
                <th className="px-4 py-3 font-semibold">Tipo</th>
                <th className="px-4 py-3 font-semibold">Finalidad</th>
                <th className="px-4 py-3 font-semibold rounded-tr-lg">Duración</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-100">
                <td className="px-4 py-3 font-medium">Google Analytics</td>
                <td className="px-4 py-3">Analítica</td>
                <td className="px-4 py-3">Analizar el tráfico y el comportamiento de los usuarios</td>
                <td className="px-4 py-3">2 años</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="px-4 py-3 font-medium">Google Adsense</td>
                <td className="px-4 py-3">Publicitaria</td>
                <td className="px-4 py-3">Mostrar publicidad personalizada</td>
                <td className="px-4 py-3">Variable</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">4. ¿Cómo Gestionar las Cookies?</h2>
        <p className="text-slate-600 leading-relaxed mb-4">Puedes gestionar y eliminar las cookies a través de la configuración de tu navegador. Ten en cuenta que la eliminación o el bloqueo de ciertas cookies puede afectar a la funcionalidad del sitio web. A continuación, te indicamos cómo hacerlo en los navegadores más comunes:</p>
        <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-4">
          <li><strong>Google Chrome:</strong> Configuración &gt; Privacidad y seguridad &gt; Cookies y otros datos de sitios</li>
          <li><strong>Mozilla Firefox:</strong> Opciones &gt; Privacidad y seguridad &gt; Cookies y datos del sitio</li>
          <li><strong>Safari:</strong> Preferencias &gt; Privacidad &gt; Cookies y datos de sitios web</li>
          <li><strong>Microsoft Edge:</strong> Configuración &gt; Cookies y permisos del sitio &gt; Cookies y datos almacenados</li>
        </ul>
        <p className="text-slate-600 leading-relaxed mb-4">También puedes visitar <strong>www.youronlinechoices.com</strong> para obtener más información sobre cómo gestionar las cookies en tu navegador o dispositivo.</p>

        <h2 className="text-xl font-bold text-emerald-700 mt-8 mb-4">5. Consentimiento</h2>
        <p className="text-slate-600 leading-relaxed">Al acceder a nuestro sitio web por primera vez, se te mostrará un banner informativo sobre el uso de cookies. Al continuar navegando o hacer clic en &quot;Aceptar&quot;, consideramos que aceptas el uso de las cookies descritas en esta política. Puedes retirar tu consentimiento en cualquier momento a través de la configuración de cookies disponible en el pie de página del sitio web.</p>
      </article>
    </div>
  );
}

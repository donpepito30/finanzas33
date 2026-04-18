import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, TrendingUp, PiggyBank, Home, Calculator } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Calculadoras Financieras',
  description: 'Herramientas gratuitas para calcular interés compuesto, ROI, hipotecas y presupuesto 50/30/20. Planifica tus finanzas personales de forma inteligente.',
};

const calculators = [
  {
    title: 'Interés Compuesto',
    description: 'Calcula cuánto crecerá tu dinero con aportaciones mensuales regulares y el poder del interés compuesto.',
    href: '/calculadoras/interes-compuesto',
    icon: TrendingUp,
    color: 'from-emerald-500 to-teal-600',
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    title: 'ROI (Retorno de Inversión)',
    description: 'Evalúa la rentabilidad de tus inversiones calculando el retorno sobre la inversión y el beneficio neto.',
    href: '/calculadoras/roi',
    icon: PiggyBank,
    color: 'from-amber-500 to-orange-600',
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-600',
  },
  {
    title: 'Calculadora de Hipoteca',
    description: 'Estima tu cuota mensual de hipoteca, el total a pagar y los intereses totales de tu préstamo.',
    href: '/calculadoras/hipoteca',
    icon: Home,
    color: 'from-sky-500 to-blue-600',
    bgColor: 'bg-sky-50',
    iconColor: 'text-sky-600',
  },
  {
    title: 'Presupuesto 50/30/20',
    description: 'Organiza tus ingresos mensuales con la regla 50/30/20: necesidades, deseos y ahorro.',
    href: '/calculadoras/50-30-20',
    icon: Calculator,
    color: 'from-violet-500 to-purple-600',
    bgColor: 'bg-violet-50',
    iconColor: 'text-violet-600',
  },
];

export default function CalculadorasPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-emerald-700 transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Volver al inicio
      </Link>

      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">
          Calculadoras Financieras
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto text-lg">
          Herramientas gratuitas para ayudarte a tomar mejores decisiones financieras. Introduce tus datos y obtén resultados al instante.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {calculators.map((calc) => {
          const Icon = calc.icon;
          return (
            <Link
              key={calc.href}
              href={calc.href}
              className="group bg-white border border-slate-100 shadow-sm rounded-2xl p-6 sm:p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-xl ${calc.bgColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <Icon className={`w-6 h-6 ${calc.iconColor}`} />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">{calc.title}</h2>
              <p className="text-slate-600 leading-relaxed text-sm">{calc.description}</p>
              <div className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold bg-gradient-to-r ${calc.color} bg-clip-text text-transparent`}>
                Abrir calculadora
                <ArrowLeft className="w-3.5 h-3.5 rotate-180 text-emerald-600 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

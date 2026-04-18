'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Calculator, Home, ShoppingBag, PiggyBank } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function Presupuesto503020() {
  const [ingresoMensual, setIngresoMensual] = useState<string>('2000');

  const ingreso = parseFloat(ingresoMensual) || 0;

  const necesidades = ingreso * 0.5;
  const deseos = ingreso * 0.3;
  const ahorro = ingreso * 0.2;

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);

  const categories = [
    {
      label: 'Necesidades',
      percentage: '50%',
      amount: necesidades,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600',
      ringColor: 'ring-emerald-200',
      icon: Home,
      description: 'Vivienda, alimentación, transporte, seguros, facturas, salud y pagos mínimos de deudas.',
    },
    {
      label: 'Deseos',
      percentage: '30%',
      amount: deseos,
      color: 'from-amber-500 to-orange-500',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-600',
      ringColor: 'ring-amber-200',
      icon: ShoppingBag,
      description: 'Ocio, restaurantes, suscripciones, hobbies, vacaciones y compras no esenciales.',
    },
    {
      label: 'Ahorro e Inversión',
      percentage: '20%',
      amount: ahorro,
      color: 'from-violet-500 to-purple-600',
      bgColor: 'bg-violet-50',
      textColor: 'text-violet-600',
      ringColor: 'ring-violet-200',
      icon: PiggyBank,
      description: 'Fondo de emergencia, inversiones, pago extra de deudas y ahorro para objetivos.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/calculadoras" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-emerald-700 transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Volver a calculadoras
      </Link>

      <div className="text-center mb-10">
        <div className="w-14 h-14 rounded-2xl bg-violet-100 flex items-center justify-center mx-auto mb-4">
          <Calculator className="w-7 h-7 text-violet-600" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">
          Presupuesto 50/30/20
        </h1>
        <p className="text-slate-600 max-w-xl mx-auto">
          Organiza tus ingresos con la popular regla 50/30/20: 50% necesidades, 30% deseos y 20% ahorro.
        </p>
      </div>

      {/* Input */}
      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 sm:p-8 mb-6">
        <div className="max-w-md mx-auto space-y-3">
          <Label htmlFor="ingreso" className="flex items-center gap-2 text-sm font-medium text-slate-700 justify-center">
            <Calculator className="w-4 h-4 text-violet-600" />
            Ingreso mensual neto (€)
          </Label>
          <Input
            id="ingreso"
            type="number"
            min="0"
            step="50"
            value={ingresoMensual}
            onChange={(e) => setIngresoMensual(e.target.value)}
            className="bg-white/80 border-slate-200 focus:border-violet-500 focus:ring-violet-500/20 text-2xl font-bold text-center"
          />
        </div>

        {/* Visual bar */}
        {ingreso > 0 && (
          <div className="mt-6">
            <div className="w-full h-8 rounded-full overflow-hidden flex">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500"
                style={{ width: '50%' }}
              />
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-orange-400 transition-all duration-500"
                style={{ width: '30%' }}
              />
              <div
                className="h-full bg-gradient-to-r from-violet-500 to-purple-400 transition-all duration-500"
                style={{ width: '20%' }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Categories */}
      <div className="grid sm:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <div key={cat.label} className={`bg-white border border-slate-100 shadow-sm rounded-2xl p-5 sm:p-6 ring-2 ${cat.ringColor}`}>
              <div className={`w-10 h-10 rounded-xl ${cat.bgColor} flex items-center justify-center mb-4`}>
                <Icon className={`w-5 h-5 ${cat.textColor}`} />
              </div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className={`text-3xl font-extrabold bg-gradient-to-r ${cat.color} bg-clip-text text-transparent`}>
                  {formatCurrency(cat.amount)}
                </span>
              </div>
              <p className="text-sm font-semibold text-slate-700">{cat.label}</p>
              <p className={`text-sm font-bold ${cat.textColor} mb-3`}>{cat.percentage}</p>
              <p className="text-xs text-slate-600 leading-relaxed">{cat.description}</p>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      {ingreso > 0 && (
        <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 mt-6 text-center">
          <p className="text-sm text-slate-600 mb-1">Total ingreso mensual</p>
          <p className="text-2xl font-extrabold text-slate-900">{formatCurrency(ingreso)}</p>
          <p className="text-xs text-slate-600 mt-1">
            {formatCurrency(necesidades)} + {formatCurrency(deseos)} + {formatCurrency(ahorro)} = {formatCurrency(ingreso)}
          </p>
        </div>
      )}
    </div>
  );
}

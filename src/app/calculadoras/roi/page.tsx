'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, PiggyBank, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ROI() {
  const [inversionInicial, setInversionInicial] = useState<string>('10000');
  const [valorFinal, setValorFinal] = useState<string>('14500');

  const initial = parseFloat(inversionInicial) || 0;
  const final_ = parseFloat(valorFinal) || 0;

  const beneficioNeto = final_ - initial;
  const roiPorcentaje = initial > 0 ? (beneficioNeto / initial) * 100 : 0;
  const esPositivo = beneficioNeto >= 0;

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/calculadoras" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-emerald-700 transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Volver a calculadoras
      </Link>

      <div className="text-center mb-10">
        <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center mx-auto mb-4">
          <PiggyBank className="w-7 h-7 text-amber-600" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">
          Calculadora de ROI
        </h1>
        <p className="text-slate-600 max-w-xl mx-auto">
          Calcula el retorno sobre tu inversión y evalúa la rentabilidad de tus decisiones financieras.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Inputs */}
        <div className="lg:col-span-3 bg-white border border-slate-100 shadow-sm rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="inversion" className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <DollarSign className="w-4 h-4 text-amber-600" />
              Inversión inicial (€)
            </Label>
            <Input
              id="inversion"
              type="number"
              min="0"
              step="100"
              value={inversionInicial}
              onChange={(e) => setInversionInicial(e.target.value)}
              className="bg-white/80 border-slate-200 focus:border-amber-500 focus:ring-amber-500/20 text-lg font-semibold"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="valorFinal" className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <PiggyBank className="w-4 h-4 text-amber-600" />
              Valor final (€)
            </Label>
            <Input
              id="valorFinal"
              type="number"
              min="0"
              step="100"
              value={valorFinal}
              onChange={(e) => setValorFinal(e.target.value)}
              className="bg-white/80 border-slate-200 focus:border-amber-500 focus:ring-amber-500/20 text-lg font-semibold"
            />
          </div>

          {/* Visual */}
          {initial > 0 && (
            <div className="pt-4">
              <p className="text-sm font-medium text-slate-600 mb-3">Representación visual</p>
              <div className="flex items-end gap-3 h-40">
                <div className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-slate-300 to-slate-200 rounded-t-lg transition-all duration-500"
                    style={{ height: `${Math.max(Math.min((initial / Math.max(initial, final_)) * 100, 100), 20)}%` }}
                  />
                  <span className="text-xs text-slate-600 mt-2 font-medium">Inversión</span>
                  <span className="text-sm font-bold text-slate-700">{formatCurrency(initial)}</span>
                </div>
                <div className="flex-1 flex flex-col items-center">
                  <div
                    className={`w-full rounded-t-lg transition-all duration-500 ${esPositivo ? 'bg-gradient-to-t from-emerald-400 to-emerald-300' : 'bg-gradient-to-t from-red-400 to-red-300'}`}
                    style={{ height: `${Math.max(Math.min((final_ / Math.max(initial, final_)) * 100, 100), 20)}%` }}
                  />
                  <span className="text-xs text-slate-600 mt-2 font-medium">Valor final</span>
                  <span className="text-sm font-bold text-slate-700">{formatCurrency(final_)}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="lg:col-span-2 space-y-4">
          <div className={`bg-white border border-slate-100 shadow-sm rounded-2xl p-6 text-center ${esPositivo ? 'ring-2 ring-emerald-200' : 'ring-2 ring-red-200'}`}>
            <p className="text-sm font-medium text-slate-600 mb-1">ROI</p>
            <div className="flex items-center justify-center gap-2">
              {esPositivo ? (
                <TrendingUp className="w-8 h-8 text-emerald-500" />
              ) : (
                <TrendingDown className="w-8 h-8 text-red-500" />
              )}
              <p className={`text-3xl sm:text-4xl font-extrabold ${esPositivo ? 'text-emerald-600' : 'text-red-600'}`}>
                {roiPorcentaje.toFixed(1)}%
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-100 shadow-sm rounded-xl p-5 flex items-center gap-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${esPositivo ? 'bg-emerald-100' : 'bg-red-100'}`}>
              {esPositivo ? (
                <TrendingUp className="w-5 h-5 text-emerald-600" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-600" />
              )}
            </div>
            <div>
              <p className="text-sm text-slate-600">Beneficio neto</p>
              <p className={`text-lg font-bold ${esPositivo ? 'text-emerald-600' : 'text-red-600'}`}>
                {beneficioNeto >= 0 ? '+' : ''}{formatCurrency(beneficioNeto)}
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-100 shadow-sm rounded-xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
              <DollarSign className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Inversión inicial</p>
              <p className="text-lg font-bold text-slate-900">{formatCurrency(initial)}</p>
            </div>
          </div>

          <div className="bg-white border border-slate-100 shadow-sm rounded-xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
              <PiggyBank className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Valor final</p>
              <p className="text-lg font-bold text-slate-900">{formatCurrency(final_)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

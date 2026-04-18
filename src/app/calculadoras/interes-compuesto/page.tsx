'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, TrendingUp, DollarSign, Wallet, Percent } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function InteresCompuesto() {
  const [aportacionMensual, setAportacionMensual] = useState<string>('300');
  const [tasaAnual, setTasaAnual] = useState<string>('7');
  const [anios, setAnios] = useState<string>('20');

  const aportacion = parseFloat(aportacionMensual) || 0;
  const tasa = parseFloat(tasaAnual) || 0;
  const years = parseFloat(anios) || 0;

  const tasaMensual = tasa / 100 / 12;
  const meses = years * 12;

  let totalInvertido = aportacion * meses;
  let saldoFinal = 0;
  let interesesGanados = 0;

  if (tasaMensual > 0 && meses > 0 && aportacion > 0) {
    saldoFinal = aportacion * ((Math.pow(1 + tasaMensual, meses) - 1) / tasaMensual);
    interesesGanados = saldoFinal - totalInvertido;
  } else if (aportacion > 0 && meses > 0) {
    saldoFinal = totalInvertido;
  }

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/calculadoras" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-emerald-700 transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Volver a calculadoras
      </Link>

      <div className="text-center mb-10">
        <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center mx-auto mb-4">
          <TrendingUp className="w-7 h-7 text-emerald-600" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">
          Calculadora de Interés Compuesto
        </h1>
        <p className="text-slate-600 max-w-xl mx-auto">
          Descubre cuánto crecerá tu dinero con aportaciones mensuales regulares y el poder del interés compuesto.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Inputs */}
        <div className="lg:col-span-3 bg-white border border-slate-100 shadow-sm rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="aportacion" className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Wallet className="w-4 h-4 text-emerald-600" />
              Aportación mensual (€)
            </Label>
            <Input
              id="aportacion"
              type="number"
              min="0"
              step="10"
              value={aportacionMensual}
              onChange={(e) => setAportacionMensual(e.target.value)}
              className="bg-white/80 border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-lg font-semibold"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tasa" className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Percent className="w-4 h-4 text-emerald-600" />
              Tasa de interés anual (%)
            </Label>
            <Input
              id="tasa"
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={tasaAnual}
              onChange={(e) => setTasaAnual(e.target.value)}
              className="bg-white/80 border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-lg font-semibold"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="anios" className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <DollarSign className="w-4 h-4 text-emerald-600" />
              Número de años
            </Label>
            <Input
              id="anios"
              type="number"
              min="1"
              max="50"
              step="1"
              value={anios}
              onChange={(e) => setAnios(e.target.value)}
              className="bg-white/80 border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 text-lg font-semibold"
            />
          </div>

          {/* Visual bar */}
          {totalInvertido > 0 && (
            <div className="pt-4">
              <p className="text-sm font-medium text-slate-600 mb-2">Desglose de tu inversión</p>
              <div className="w-full h-6 rounded-full overflow-hidden bg-slate-100 flex">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all duration-500"
                  style={{ width: `${(totalInvertido / (saldoFinal || 1)) * 100}%` }}
                />
                {interesesGanados > 0 && (
                  <div
                    className="h-full bg-gradient-to-r from-teal-400 to-teal-500 transition-all duration-500"
                    style={{ width: `${(interesesGanados / (saldoFinal || 1)) * 100}%` }}
                  />
                )}
              </div>
              <div className="flex justify-between mt-2 text-xs text-slate-600">
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block" />
                  Aportado: {formatCurrency(totalInvertido)}
                </span>
                {interesesGanados > 0 && (
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-sm bg-teal-400 inline-block" />
                    Intereses: {formatCurrency(interesesGanados)}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 text-center">
            <p className="text-sm font-medium text-slate-600 mb-1">Saldo final</p>
            <p className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              {formatCurrency(saldoFinal)}
            </p>
          </div>

          <div className="bg-white border border-slate-100 shadow-sm rounded-xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
              <Wallet className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Total invertido</p>
              <p className="text-lg font-bold text-slate-900">{formatCurrency(totalInvertido)}</p>
            </div>
          </div>

          <div className="bg-white border border-slate-100 shadow-sm rounded-xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center shrink-0">
              <TrendingUp className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Intereses generados</p>
              <p className="text-lg font-bold text-teal-600">{formatCurrency(interesesGanados)}</p>
            </div>
          </div>

          <div className="bg-white border border-slate-100 shadow-sm rounded-xl p-5">
            <p className="text-sm text-slate-600 mb-1">Porcentaje de crecimiento</p>
            <p className="text-2xl font-extrabold text-slate-900">
              {totalInvertido > 0 ? (((saldoFinal - totalInvertido) / totalInvertido) * 100).toFixed(1) : '0'}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

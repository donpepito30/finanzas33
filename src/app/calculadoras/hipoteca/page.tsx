'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Home, CalendarDays, Percent, Banknote, TrendingDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function Hipoteca() {
  const [capital, setCapital] = useState<string>('200000');
  const [tasaAnual, setTasaAnual] = useState<string>('3.5');
  const [plazoAnios, setPlazoAnios] = useState<string>('30');

  const P = parseFloat(capital) || 0;
  const tasa = parseFloat(tasaAnual) || 0;
  const plazo = parseFloat(plazoAnios) || 0;

  const tasaMensual = tasa / 100 / 12;
  const numPagos = plazo * 12;

  let cuotaMensual = 0;
  let totalPagado = 0;
  let totalIntereses = 0;

  if (tasaMensual > 0 && numPagos > 0 && P > 0) {
    const factor = Math.pow(1 + tasaMensual, numPagos);
    cuotaMensual = P * (tasaMensual * factor) / (factor - 1);
    totalPagado = cuotaMensual * numPagos;
    totalIntereses = totalPagado - P;
  } else if (P > 0 && numPagos > 0) {
    cuotaMensual = P / numPagos;
    totalPagado = P;
    totalIntereses = 0;
  }

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);

  const porcentajeIntereses = totalPagado > 0 ? (totalIntereses / totalPagado) * 100 : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/calculadoras" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-emerald-700 transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Volver a calculadoras
      </Link>

      <div className="text-center mb-10">
        <div className="w-14 h-14 rounded-2xl bg-sky-100 flex items-center justify-center mx-auto mb-4">
          <Home className="w-7 h-7 text-sky-600" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2">
          Calculadora de Hipoteca
        </h1>
        <p className="text-slate-600 max-w-xl mx-auto">
          Estima tu cuota mensual, el total a pagar y los intereses totales de tu préstamo hipotecario.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Inputs */}
        <div className="lg:col-span-3 bg-white border border-slate-100 shadow-sm rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="capital" className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Banknote className="w-4 h-4 text-sky-600" />
              Capital del préstamo (€)
            </Label>
            <Input
              id="capital"
              type="number"
              min="0"
              step="5000"
              value={capital}
              onChange={(e) => setCapital(e.target.value)}
              className="bg-white/80 border-slate-200 focus:border-sky-500 focus:ring-sky-500/20 text-lg font-semibold"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tasa" className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <Percent className="w-4 h-4 text-sky-600" />
              Tipo de interés anual (%)
            </Label>
            <Input
              id="tasa"
              type="number"
              min="0"
              max="30"
              step="0.1"
              value={tasaAnual}
              onChange={(e) => setTasaAnual(e.target.value)}
              className="bg-white/80 border-slate-200 focus:border-sky-500 focus:ring-sky-500/20 text-lg font-semibold"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="plazo" className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <CalendarDays className="w-4 h-4 text-sky-600" />
              Plazo del préstamo (años)
            </Label>
            <Input
              id="plazo"
              type="number"
              min="1"
              max="40"
              step="1"
              value={plazoAnios}
              onChange={(e) => setPlazoAnios(e.target.value)}
              className="bg-white/80 border-slate-200 focus:border-sky-500 focus:ring-sky-500/20 text-lg font-semibold"
            />
          </div>

          {/* Visual bar */}
          {totalPagado > 0 && (
            <div className="pt-4">
              <p className="text-sm font-medium text-slate-600 mb-2">Desglose del coste total</p>
              <div className="w-full h-6 rounded-full overflow-hidden bg-slate-100 flex">
                <div
                  className="h-full bg-gradient-to-r from-sky-400 to-sky-500 transition-all duration-500"
                  style={{ width: `${(P / totalPagado) * 100}%` }}
                />
                {totalIntereses > 0 && (
                  <div
                    className="h-full bg-gradient-to-r from-rose-400 to-rose-500 transition-all duration-500"
                    style={{ width: `${porcentajeIntereses}%` }}
                  />
                )}
              </div>
              <div className="flex justify-between mt-2 text-xs text-slate-600">
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded-sm bg-sky-400 inline-block" />
                  Capital: {formatCurrency(P)}
                </span>
                {totalIntereses > 0 && (
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-sm bg-rose-400 inline-block" />
                    Intereses: {formatCurrency(totalIntereses)}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 text-center ring-2 ring-sky-200">
            <p className="text-sm font-medium text-slate-600 mb-1">Cuota mensual</p>
            <p className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">
              {formatCurrency(cuotaMensual)}
            </p>
            <p className="text-xs text-slate-600 mt-1">durante {Math.round(numPagos)} meses</p>
          </div>

          <div className="bg-white border border-slate-100 shadow-sm rounded-xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
              <Banknote className="w-5 h-5 text-slate-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Total a pagar</p>
              <p className="text-lg font-bold text-slate-900">{formatCurrency(totalPagado)}</p>
            </div>
          </div>

          <div className="bg-white border border-slate-100 shadow-sm rounded-xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-rose-100 flex items-center justify-center shrink-0">
              <TrendingDown className="w-5 h-5 text-rose-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">Total intereses</p>
              <p className="text-lg font-bold text-rose-600">{formatCurrency(totalIntereses)}</p>
            </div>
          </div>

          <div className="bg-white border border-slate-100 shadow-sm rounded-xl p-5">
            <p className="text-sm text-slate-600 mb-1">Porcentaje de intereses</p>
            <p className="text-2xl font-extrabold text-slate-900">
              {porcentajeIntereses.toFixed(1)}%
            </p>
            <p className="text-xs text-slate-600 mt-0.5">del total pagado son intereses</p>
          </div>
        </div>
      </div>
    </div>
  );
}

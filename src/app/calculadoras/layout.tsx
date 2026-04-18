import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Calculadoras Financieras',
  description: 'Herramientas gratuitas para calcular interés compuesto, ROI, hipotecas y presupuesto 50/30/20. Planifica tus finanzas personales.',
};

export default function CalculadorasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

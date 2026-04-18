'use client';
import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { ArrowLeft, Mail, Send, User, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    asunto: '',
    mensaje: '',
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success('Mensaje enviado correctamente. Te responderemos en menos de 24 horas.');
    setFormData({ nombre: '', email: '', asunto: '', mensaje: '' });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-emerald-700 transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Volver al inicio
      </Link>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Info Section */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">
              Contacto
            </h1>
            <p className="text-slate-600 leading-relaxed">
              ¿Tienes alguna pregunta, sugerencia o quieres colaborar con nosotros? Estamos aquí para ayudarte.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-white border border-slate-100 shadow-sm rounded-xl p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-emerald-700" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 text-sm">Email</h3>
                <p className="text-slate-600 text-sm mt-0.5">info@finanzasclarashoy.com</p>
              </div>
            </div>

            <div className="bg-white border border-slate-100 shadow-sm rounded-xl p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5 text-emerald-700" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 text-sm">Respuesta rápida</h3>
                <p className="text-slate-600 text-sm mt-0.5">Te respondemos en menos de 24 horas laborables</p>
              </div>
            </div>

            <div className="bg-white border border-slate-100 shadow-sm rounded-xl p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-emerald-700" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 text-sm">Colaboraciones</h3>
                <p className="text-slate-600 text-sm mt-0.5">Abiertos a colaboraciones con profesionales del sector</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-1">Envíanos un mensaje</h2>
              <p className="text-slate-600 text-sm">Todos los campos son obligatorios</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="nombre" className="text-sm font-medium text-slate-700">
                  Nombre completo
                </label>
                <Input
                  id="nombre"
                  type="text"
                  placeholder="Tu nombre"
                  required
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="bg-white/80 border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-slate-700">
                  Correo electrónico
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-white/80 border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="asunto" className="text-sm font-medium text-slate-700">
                Asunto
              </label>
              <Input
                id="asunto"
                type="text"
                placeholder="¿Sobre qué quieres hablar?"
                required
                value={formData.asunto}
                onChange={(e) => setFormData({ ...formData, asunto: e.target.value })}
                className="bg-white/80 border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="mensaje" className="text-sm font-medium text-slate-700">
                Mensaje
              </label>
              <Textarea
                id="mensaje"
                placeholder="Escribe tu mensaje aquí..."
                required
                rows={5}
                value={formData.mensaje}
                onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                className="bg-white/80 border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 resize-none"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold py-3 rounded-xl shadow-lg shadow-emerald-600/20 transition-all duration-200"
            >
              <Send className="w-4 h-4 mr-2" />
              Enviar mensaje
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

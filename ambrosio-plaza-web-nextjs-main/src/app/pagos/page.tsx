"use client";

import React, { useMemo, useEffect, useState } from "react";
import { AlertCircle, Calendar, CreditCard, FileText, MessageCircle, Phone } from "lucide-react";

type Pago = {
  id: number;
  periodo: string;
  concepto: string;
  monto: string;
  fechaLimite: string; 
  observaciones: string | null;
};

export default function PagosPage() {
  const [pagos, setPagos] = useState<Pago[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPagos = async () => {
      try {
        const response = await fetch("/api/pagos");
        const data = await response.json();
        setPagos(data);
      } catch (error) {
        console.error("Error fetching pagos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPagos();
  }, []);

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const pagosVencidos = useMemo(() => 
    pagos.filter((p) => new Date(p.fechaLimite) < hoy), 
    [pagos]
  );
  const proximosPagos = useMemo(() => 
    pagos.filter((p) => new Date(p.fechaLimite) >= hoy), 
    [pagos]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 py-10 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto bg-white/90 border border-blue-200 rounded-3xl shadow-2xl backdrop-blur-xl p-6 sm:p-10 lg:p-12 space-y-10">
        <header className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-600">
            Control de pagos
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-900 leading-tight">
            Pagos y mensualidades
          </h1>
          <p className="text-base sm:text-lg text-blue-800 max-w-3xl">
            Consulta el estado de tus pagos, fechas límite y montos correspondientes. Mantén al día tus obligaciones financieras con la institución.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="https://wa.me/584244425694"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-green-500 px-4 py-2 text-white font-semibold shadow hover:bg-green-600 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              Consultar por WhatsApp
            </a>
            <a
              href="mailto:pagos@ambrosio-plaza.edu.ve"
              className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700 font-semibold hover:bg-blue-100 transition-all"
            >
              <Phone className="w-4 h-4" />
              Contactar administración
            </a>
            
          </div>
        </header>

        {loading && (
          <div className="text-center py-12 text-blue-700">Cargando pagos...</div>
        )}
        {!loading && pagosVencidos.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-6 h-6 text-red-500" />
              <h2 className="text-xl font-bold text-red-700">Pagos Vencidos/Finalizados ({pagosVencidos.length})</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {pagosVencidos.map((pago) => (
                <article
                  key={pago.id}
                  className="rounded-2xl border-2 border-red-200 bg-red-50 p-5 flex flex-col gap-3 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <span className="text-xs font-semibold text-red-500 uppercase">Concepto</span>
                      <h3 className="text-base font-bold text-red-900 leading-tight">{pago.concepto}</h3>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white uppercase">
                      Vencido
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="block text-xs text-red-600">Fecha límite</span>
                      <span className="font-semibold text-red-900">{new Date(pago.fechaLimite).toLocaleDateString('es-VE')}</span>
                    </div>
                    <div>
                      <span className="block text-xs text-red-600">Monto</span>
                      <span className="font-bold text-red-900 text-lg">{pago.monto}</span>
                    </div>
                  </div>
                  {pago.observaciones && <p className="text-xs text-red-700">{pago.observaciones}</p>}

                </article>
              ))}
            </div>
          </section>
        )}

        {!loading && (
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <Calendar className="w-6 h-6 text-green-500" />
            <h2 className="text-xl font-bold text-blue-900">Próximos pagos ({proximosPagos.length})</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {proximosPagos.map((pago) => (
              <article
                key={pago.id}
                className="rounded-2xl border border-blue-100 bg-white p-5 flex flex-col gap-3 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <span className="text-xs font-semibold text-blue-500 uppercase">Concepto</span>
                    <h3 className="text-base font-bold text-blue-900 leading-tight">{pago.concepto}</h3>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-green-500 px-3 py-1 text-xs font-semibold text-white uppercase">
                    Próximo
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="block text-xs text-blue-600">Fecha límite</span>
                    <span className="font-semibold text-blue-900">{new Date(pago.fechaLimite).toLocaleDateString('es-VE')}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-blue-600">Monto</span>
                    <span className="font-bold text-blue-900 text-lg">{pago.monto}</span>
                  </div>
                </div>
                {pago.observaciones && <p className="text-xs text-blue-700">{pago.observaciones}</p>}
              </article>
            ))}
          </div>
        </section>
        )}

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-lg space-y-4">
            <h2 className="text-xl font-bold text-blue-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Información de pago
            </h2>
            <ul className="space-y-3 text-sm text-blue-700">
              <li>
                <strong className="text-blue-900">Formas de pago:</strong> Efectivo, transferencia bancaria o depósito.
              </li>
              <li>
                <strong className="text-blue-900">Horarios de caja:</strong> Lunes a viernes de 8:00 a.m. a 2:00 p.m.
              </li>
              <li>
                <strong className="text-blue-900">Cuentas bancarias:</strong> Solicítalas al correo oficial para garantizar operaciones seguras.
              </li>
              <li>
                <strong className="text-blue-900">Comprobantes:</strong> Conserva tus recibos de pago para futuras referencias.
              </li>
            </ul>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-blue-400 text-white shadow-xl p-6 flex flex-col justify-between">
            <div className="space-y-3">
              <h2 className="text-2xl font-bold">¿Necesitas ayuda con tus pagos?</h2>
              <p className="text-sm sm:text-base text-blue-50">
                Si tienes dudas sobre montos, fechas o formas de pago, nuestro equipo administrativo está disponible para asistirte.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href="https://wa.me/584244425694"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-blue-700 font-semibold shadow hover:bg-blue-50 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Escribir por WhatsApp
              </a>
              <a
                href="mailto:pagos@ambrosio-plaza.edu.ve"
                className="inline-flex items-center gap-2 rounded-xl border border-white/60 px-4 py-2 text-white font-semibold hover:bg-white/10 transition-all"
              >
                <Phone className="w-4 h-4" />
                Enviar correo
              </a>
            </div>
        </div>
        </section>
      </div>
    </div>
  );
}

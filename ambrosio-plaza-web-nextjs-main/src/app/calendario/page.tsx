"use client";

import React, { useMemo, useState, useEffect } from "react";

type Evento = {
  id: number;
  fecha: string;
  titulo: string;
  descripcion: string;
  categoria: "Académico" | "Comunidad" | "Administrativo" | "Especial";
};

const nombresDias = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

const formatearFechaLarga = (fecha: Date) =>
  fecha.toLocaleDateString("es-VE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const hoyNormalizado = () => {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  return hoy;
};

export default function CalendarioPage() {
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [loading, setLoading] = useState(true);
  const [fechaSeleccionada, setFechaSeleccionada] = useState<Date>(hoyNormalizado());

  useEffect(() => {
    const fetchEventos = async () => {
      try {
        const response = await fetch("/api/eventos");
        const data = await response.json();
        setEventos(data);
      } catch (error) {
        console.error("Error fetching eventos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEventos();
  }, []);

  const fechaActual = fechaSeleccionada;

  const eventosDelDia = useMemo(
    () =>
      eventos.filter((evento) => {
        const fechaEvento = new Date(evento.fecha);
        fechaEvento.setHours(0, 0, 0, 0);
        return fechaEvento.getTime() === fechaActual.getTime();
      }),
    [fechaActual, eventos]
  );

  const proximosEventos = useMemo(() => {
    const hoy = hoyNormalizado();
    return eventos
      .filter((evento) => new Date(evento.fecha) >= hoy)
      .sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime())
      .slice(0, 12);
  }, [eventos]);

  const irAlMes = (direccion: number) => {
    const nuevaFecha = new Date(fechaActual);
    nuevaFecha.setMonth(fechaActual.getMonth() + direccion);
    setFechaSeleccionada(new Date(nuevaFecha.getFullYear(), nuevaFecha.getMonth(), 1));
  };

  const construirDiasMes = () => {
    const dias: React.ReactNode[] = [];
    const primerDiaSemana = new Date(
      fechaActual.getFullYear(),
      fechaActual.getMonth(),
      1
    ).getDay();
    const totalDias = new Date(
      fechaActual.getFullYear(),
      fechaActual.getMonth() + 1,
      0
    ).getDate();
    const hoy = hoyNormalizado();

    for (let i = 0; i < primerDiaSemana; i++) {
      dias.push(<div key={`empty-${i}`} className="aspect-square" />);
    }

    for (let dia = 1; dia <= totalDias; dia++) {
      const fechaDia = new Date(
        fechaActual.getFullYear(),
        fechaActual.getMonth(),
        dia
      );
      fechaDia.setHours(0, 0, 0, 0);

      const esHoy = fechaDia.getTime() === hoy.getTime();
      const esSeleccionado = fechaDia.getTime() === fechaActual.getTime();
      const tieneEvento = eventos.some((evento) => {
        const fechaEvento = new Date(evento.fecha);
        fechaEvento.setHours(0, 0, 0, 0);
        return fechaEvento.getTime() === fechaDia.getTime();
      });

      dias.push(
        <button
          key={dia}
          onClick={() => setFechaSeleccionada(fechaDia)}
          className={`aspect-square flex flex-col items-center justify-center rounded-2xl border transition-all text-sm sm:text-base font-semibold shadow-sm
            ${esSeleccionado ? "bg-blue-600 text-white border-blue-600 shadow-lg" : "bg-white text-blue-900 border-blue-100 hover:border-blue-400 hover:shadow-md"}
            ${esHoy && !esSeleccionado ? "ring-2 ring-blue-500" : ""}`}
          aria-label={`Seleccionar día ${dia}`}
        >
          {dia}
          {tieneEvento && (
            <span className="mt-1 inline-flex h-1.5 w-1.5 rounded-full bg-blue-600" />
          )}
        </button>
      );
    }

    return dias;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 py-10 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto bg-white/90 border border-blue-200 rounded-3xl shadow-2xl backdrop-blur-xl p-6 sm:p-10 lg:p-12">
          <div className="text-center py-12 text-blue-700">Cargando calendario...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400 py-10 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto bg-white/90 border border-blue-200 rounded-3xl shadow-2xl backdrop-blur-xl p-6 sm:p-10 lg:p-12 space-y-8">
        <header className="space-y-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-sm font-semibold text-blue-700">
            Planificación Académica
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-900">
            Calendario institucional 2025
          </h1>
          <p className="text-base sm:text-lg text-blue-800 max-w-3xl mx-auto">
            Consulta los hitos académicos, reuniones y actividades clave de la Unidad Educativa Ambrosio Plaza. Selecciona un día para conocer los detalles del evento y mantente al día con nuestras novedades.
          </p>
        </header>

        <section className="space-y-7">
          <div className="bg-white rounded-3xl border border-blue-100 shadow-xl p-5 sm:p-6 lg:p-7 space-y-5">
            <div className="flex items-center justify-between">
              <button
                onClick={() => irAlMes(-1)}
                className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-blue-700 font-semibold hover:bg-blue-100 transition-all"
                aria-label="Mes anterior"
              >
                &#8592;
              </button>
              <div className="text-center">
                <h2 className="text-xl sm:text-2xl font-bold text-blue-900 capitalize">
                  {fechaActual.toLocaleDateString("es-ES", {
                    month: "long",
                    year: "numeric",
                  })}
                </h2>
                <p className="text-sm text-blue-500">
                  Selecciona un día para ver eventos programados.
                </p>
              </div>
              <button
                onClick={() => irAlMes(1)}
                className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-blue-700 font-semibold hover:bg-blue-100 transition-all"
                aria-label="Mes siguiente"
              >
                &#8594;
              </button>
            </div>

            <div className="grid grid-cols-7 text-center text-xs font-semibold uppercase tracking-wide text-blue-500">
              {nombresDias.map((dia) => (
                <span key={dia} className="py-2">
                  {dia}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2 sm:gap-3 md:gap-4">
              {construirDiasMes()}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-blue-100 bg-white/85 shadow-lg p-6 sm:px-7 sm:py-7">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-xl font-bold text-blue-900">
                    {formatearFechaLarga(fechaActual)}
                  </h2>
                  <p className="text-sm text-blue-600">
                    Actividades planificadas para este día.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-600">
                  Agenda institucional
                </span>
              </div>
              {eventosDelDia.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {eventosDelDia.map((evento, index) => {
                    const fechaEvento = new Date(evento.fecha);
                    return (
                    <article
                      key={`${evento.id}-${index}`}
                      className="rounded-2xl border border-blue-200 bg-white p-5 flex flex-col gap-2 shadow-sm"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex flex-col items-center justify-between rounded-xl bg-blue-600 text-white w-14 h-16 shrink-0 py-2">
                          <span className="text-lg font-extrabold leading-none">
                            {fechaEvento.getDate()}
                          </span>
                          <span className="text-[11px] uppercase tracking-wide leading-tight text-blue-100">
                            {fechaEvento.toLocaleDateString("es-ES", { month: "short" })}
                          </span>
                          <span className="text-[10px] font-semibold leading-tight text-blue-100">
                            {fechaEvento.getFullYear()}
                          </span>
                        </div>
                        <div className="flex-1 space-y-1">
                          <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${evento.categoria === "Especial" ? "bg-amber-100 text-amber-700" : evento.categoria === "Comunidad" ? "bg-green-100 text-green-700" : evento.categoria === "Académico" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"}`}>
                            {evento.categoria}
                          </span>
                          <h3 className="text-sm sm:text-base font-semibold text-blue-900 leading-snug">
                            {evento.titulo}
                          </h3>
                          <p className="text-xs sm:text-sm text-blue-700 leading-normal">
                            {evento.descripcion}
                          </p>
                        </div>
                      </div>
                    </article>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-blue-200 bg-blue-50/60 p-6 text-center text-blue-700 font-semibold">
                  No hay actividades registradas para este día.
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-blue-100 bg-white/85 shadow-lg p-6 sm:px-7 sm:py-7 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-blue-900">
                    Próximos eventos destacados
                  </h2>
                  <p className="text-sm text-blue-600 max-w-xl">
                    Consulta las actividades especiales y comunitarias programadas antes del receso navideño.
                  </p>
                </div>
                <span className="text-xs font-semibold text-blue-500 uppercase">Agenda 2025</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 items-stretch">
                {proximosEventos.map((evento) => {
                  const fechaEvento = new Date(evento.fecha);
                  return (
                  <article
                    key={`${evento.id}-${evento.fecha}`}
                    className="rounded-2xl border border-blue-100 bg-white p-5 flex flex-col gap-3 shadow-sm hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex flex-col items-center justify-between rounded-xl bg-blue-600 text-white w-14 h-16 shrink-0 py-2">
                        <span className="text-lg font-extrabold leading-none">
                          {fechaEvento.getDate()}
                        </span>
                        <span className="text-[11px] uppercase tracking-wide leading-tight text-blue-100">
                          {fechaEvento.toLocaleDateString("es-ES", { month: "short" })}
                        </span>
                        <span className="text-[10px] font-semibold leading-tight text-blue-100">
                          {fechaEvento.getFullYear()}
                        </span>
                      </div>
                      <div className="flex-1 space-y-1">
                        <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${evento.categoria === "Especial" ? "bg-amber-100 text-amber-700" : evento.categoria === "Comunidad" ? "bg-green-100 text-green-700" : evento.categoria === "Académico" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"}`}>
                          {evento.categoria}
                        </span>
                        <h3 className="text-sm sm:text-base font-semibold text-blue-900 leading-snug">
                          {evento.titulo}
                        </h3>
                        <p className="text-xs sm:text-sm text-blue-700 leading-normal">
                          {evento.descripcion}
                        </p>
                      </div>
                    </div>
                    <div className="text-[11px] font-semibold text-blue-500 uppercase tracking-wide flex items-center justify-between">
                      <span>{formatearFechaLarga(fechaEvento)}</span>
                      <span className="text-blue-400">#{fechaEvento.getFullYear()}</span>
                    </div>
                  </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

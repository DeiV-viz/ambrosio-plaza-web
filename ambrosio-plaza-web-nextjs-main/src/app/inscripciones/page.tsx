"use client";

import React, { useMemo, useState, useEffect } from "react";
import { FileText, GraduationCap, MessageCircle, Phone, ShieldCheck, Users } from "lucide-react";

type PeriodoInscripcion = {
  id: number;
  periodo: string;
  fechaInicio: string; 
  fechaFin: string; 
  matricula: string;
  descripcion: string;
  modalidad: "Nuevos ingresos" | "Regulares" | "Traslados" | "General";
};

type RequisitoInscripcion = {
  id: number;
  categoria: string;
  descripcion: string;
};

const pasosInscripcion = [
  {
    titulo: "Pre-registro en línea",
    descripcion:
      "Completa el formulario digital con los datos del estudiante y del representante. Recibirás un correo con las indicaciones para la cita presencial.",
    icono: <FileText className="w-10 h-10 text-blue-500" />,
  },
  {
    titulo: "Entrega de recaudos",
    descripcion:
      "Acude a la institución con la documentación solicitada. Nuestro personal verificará la información y validará el expediente.",
    icono: <ShieldCheck className="w-10 h-10 text-blue-500" />,
  },
  {
    titulo: "Formalización y pago",
    descripcion:
      "Realiza el pago de matrícula en caja o vía transferencia. Te entregaremos el carnet provisional y el cronograma de inducción.",
    icono: <Users className="w-10 h-10 text-blue-500" />,
  },
  {
    titulo: "Inducción de bienvenida",
    descripcion:
      "Asiste junto al estudiante a la jornada de bienvenida donde conocerán a los docentes, autoridades y el reglamento interno.",
    icono: <GraduationCap className="w-10 h-10 text-blue-500" />,
  },
];

type CategoriaRequisitos = "Nuevos ingresos" | "Regulares" | "Traslados";

const requisitosPorCategoria: Record<CategoriaRequisitos, string[]> = {
  "Nuevos ingresos": [],
  Regulares: [],
  Traslados: [],
};

const formatosFecha = (iso: string) =>
  new Date(iso).toLocaleDateString("es-VE", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

const obtenerEstado = (inicioIso: string, finIso: string) => {
  const hoy = new Date();
  const inicio = new Date(inicioIso);
  const fin = new Date(finIso);

  if (hoy >= inicio && hoy <= fin) {
    return { etiqueta: "En curso", color: "bg-green-100 text-green-700" } as const;
  }
  if (hoy < inicio) {
    return { etiqueta: "Próximo", color: "bg-amber-100 text-amber-700" } as const;
  }
  return { etiqueta: "Finalizado", color: "bg-gray-100 text-gray-600" } as const;
};

export default function InscripcionesPage() {
  const [categoriaRequisitos, setCategoriaRequisitos] = useState<CategoriaRequisitos>("Nuevos ingresos");
  const [periodos, setPeriodos] = useState<PeriodoInscripcion[]>([]);
  const [requisitos, setRequisitos] = useState<RequisitoInscripcion[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [periodosRes, requisitosRes] = await Promise.all([
          fetch("/api/inscripciones"),
          fetch("/api/inscripciones/requisitos"),
        ]);
        
        const periodosData = await periodosRes.json();
        const requisitosData = await requisitosRes.json();
        
        setPeriodos(periodosData);
        setRequisitos(requisitosData);
        
        // Organizar requisitos por categoría
        const requisitosOrganizados: Record<string, string[]> = {
          "Nuevos ingresos": [],
          "Regulares": [],
          "Traslados": [],
        };
        
        requisitosData.forEach((req: RequisitoInscripcion) => {
          if (requisitosOrganizados[req.categoria]) {
            requisitosOrganizados[req.categoria].push(req.descripcion);
          }
        });
        
        Object.keys(requisitosPorCategoria).forEach((cat) => {
          requisitosPorCategoria[cat as CategoriaRequisitos] = requisitosOrganizados[cat] || [];
        });
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const periodoActivo = useMemo(
    () => periodos.find((p) => obtenerEstado(p.fechaInicio, p.fechaFin).etiqueta === "En curso") ?? periodos[0],
    [periodos]
  );

  const estadoPeriodoActivo = periodoActivo ? obtenerEstado(periodoActivo.fechaInicio, periodoActivo.fechaFin) : { etiqueta: "No disponible", color: "bg-gray-100 text-gray-600" };
  const esPeriodoActivo = estadoPeriodoActivo.etiqueta === "En curso";

  const handleDescargarPlanilla = async () => {
    try {
      // En Next.js, los archivos en public se sirven desde la raíz
      const response = await fetch("/planilla-inscripcion.pdf");
      if (!response.ok) {
        throw new Error("No se pudo descargar el archivo");
      }
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "planilla-inscripcion-ambrosio-plaza.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error al descargar:", error);
      alert("No se pudo descargar: " + (error instanceof Error ? error.message : "Error desconocido"));
    }
  };

  const handleReservarCita = (periodo: PeriodoInscripcion) => {
    const mensaje = encodeURIComponent(
      `Hola, me interesa reservar una cita para el proceso de inscripción del periodo ${periodo.periodo}. ¿Podrían ayudarme?`
    );
    window.open(`https://wa.me/584244425694?text=${mensaje}`, "_blank");
  };

  const handleVerRequisitos = (periodo: PeriodoInscripcion) => {
   
    let categoria: CategoriaRequisitos = "Nuevos ingresos";
    if (periodo.modalidad === "Traslados") categoria = "Traslados";
    if (periodo.modalidad === "Regulares") categoria = "Regulares";
    setCategoriaRequisitos(categoria);
    
    document.getElementById("requisitos-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 py-10 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto bg-white/90 border border-blue-200 rounded-3xl shadow-2xl backdrop-blur-xl p-6 sm:p-10 lg:p-12">
          <div className="text-center py-12 text-blue-700">Cargando información...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 py-10 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto bg-white/90 border border-blue-200 rounded-3xl shadow-2xl backdrop-blur-xl p-6 sm:p-10 lg:p-12 space-y-12">
        <header className="grid gap-6 lg:grid-cols-[1.1fr_1fr] items-center">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-600">
              Inscripciones abiertas
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-900 leading-tight">
              Todo lo que necesitas para formalizar tu inscripción en Ambrosio Plaza
            </h1>
            <p className="text-base sm:text-lg text-blue-800 max-w-2xl">
              Consulta fechas, tarifas y requisitos según tu perfil. Nuestro equipo está disponible para acompañarte en cada paso del proceso.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://wa.me/584244425694"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-green-500 px-4 py-2 text-white font-semibold shadow hover:bg-green-600 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Asesoría por WhatsApp
              </a>
              <a
                href="mailto:inscripciones@ambrosio-plaza.edu.ve"
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700 font-semibold hover:bg-blue-100 transition-all"
              >
                <Phone className="w-4 h-4" />
                Agendar cita telefónica
              </a>
              <button
                onClick={handleDescargarPlanilla}
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 px-4 py-2 text-blue-800 font-semibold hover:bg-blue-100 transition-all"
              >
                <FileText className="w-4 h-4" />
                Descargar planilla
              </button>
            </div>
          </div>
          {periodoActivo && (
          <div className="bg-gradient-to-br from-blue-500 via-blue-400 to-blue-300 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
            <p className="uppercase text-xs font-semibold tracking-[0.2em] text-blue-100">
              {esPeriodoActivo ? "Periodo activo" : "Periodo finalizado"}
            </p>
            <h2 className="text-3xl font-extrabold mt-2">
              {periodoActivo.periodo}
            </h2>
            <div className="mt-4 space-y-3 text-sm sm:text-base">
              <div className="flex items-center justify-between">
                <span className="text-blue-100">Inicio</span>
                <span className="font-semibold">{formatosFecha(periodoActivo.fechaInicio)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-blue-100">Cierre</span>
                <span className="font-semibold">{formatosFecha(periodoActivo.fechaFin)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-blue-100">Inversión matrícula</span>
                <span className="text-lg font-semibold">{periodoActivo.matricula}</span>
              </div>
            </div>
            <p className="mt-4 text-sm text-blue-100">
              Recuerda asistir con antelación a tu cita para agilizar la verificación de documentos.
            </p>
          </div>
          )}
        </header>

        <section className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-2xl font-bold text-blue-900">Calendario y estados de inscripción</h2>
            <span className="text-xs font-semibold uppercase text-blue-500">Actualizado al {new Date().toLocaleDateString("es-VE")}</span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {periodos.map((periodo) => {
              const estado = obtenerEstado(periodo.fechaInicio, periodo.fechaFin);
              return (
                <article
                  key={periodo.id}
                  className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm hover:shadow-xl transition-all flex flex-col gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-blue-500 uppercase">Periodo</span>
                      <h3 className="text-lg font-bold text-blue-900 leading-tight">{periodo.periodo}</h3>
                    </div>
                    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${estado.color}`}>
                      {estado.etiqueta}
                    </span>
                  </div>
                  <p className="text-sm text-blue-700 leading-normal flex-1">
                    {periodo.descripcion}
                  </p>
                  <div className="grid grid-cols-2 gap-3 text-sm text-blue-800">
                    <div className="rounded-xl bg-blue-50 border border-blue-100 p-3">
                      <span className="block text-xs uppercase text-blue-400">Inicio</span>
                      <span className="font-semibold">{formatosFecha(periodo.fechaInicio)}</span>
                    </div>
                    <div className="rounded-xl bg-blue-50 border border-blue-100 p-3">
                      <span className="block text-xs uppercase text-blue-400">Cierre</span>
                      <span className="font-semibold">{formatosFecha(periodo.fechaFin)}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-blue-500">Matrícula</span>
                    <span className="text-xl font-bold text-blue-900">{periodo.matricula}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {estado.etiqueta === "En curso" ? (
                      <>
                        <button
                          onClick={() => handleReservarCita(periodo)}
                          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700 transition-all"
                        >
                          Reservar cita
                        </button>
                        <button
                          onClick={() => handleVerRequisitos(periodo)}
                          className="inline-flex items-center gap-2 rounded-xl border border-blue-200 px-4 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-100 transition-all"
                        >
                          Ver requisitos sugeridos
                        </button>
                      </>
                    ) : (
                      <span className="text-xs text-blue-500 italic">
                        {estado.etiqueta === "Finalizado" ? "Este período ha finalizado" : "Este período aún no está disponible"}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h2 className="text-2xl font-bold text-blue-900">Pasos para completar tu inscripción</h2>
            <span className="text-xs font-semibold uppercase text-blue-500">Proceso 2025</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {pasosInscripcion.map((paso, index) => (
              <article
                key={paso.titulo}
                className="rounded-2xl border border-blue-100 bg-white p-5 flex flex-col gap-3 shadow-sm hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center rounded-xl bg-blue-50 border border-blue-100 w-12 h-12 font-bold text-blue-600">
                    {index + 1}
                  </div>
                  {paso.icono}
                </div>
                <h3 className="text-base font-semibold text-blue-900">{paso.titulo}</h3>
                <p className="text-sm text-blue-700 leading-normal flex-1">{paso.descripcion}</p>
              </article>
            ))}
        </div>
        </section>

        <section id="requisitos-section" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h2 className="text-2xl font-bold text-blue-900">Requisitos por tipo de inscripción</h2>
            <div className="inline-flex rounded-xl bg-blue-50 p-1">
              {(Object.keys(requisitosPorCategoria) as CategoriaRequisitos[]).map((categoria) => (
          <button
                  key={categoria}
                  onClick={() => setCategoriaRequisitos(categoria)}
                  className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all ${
                    categoriaRequisitos === categoria
                      ? "bg-blue-600 text-white shadow"
                      : "text-blue-700 hover:bg-blue-100"
                  }`}
                >
                  {categoria}
          </button>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-blue-100 bg-white/85 shadow-lg p-6 sm:p-8">
            <ul className="space-y-3 text-sm sm:text-base text-blue-800">
              {requisitosPorCategoria[categoriaRequisitos].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-blue-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs sm:text-sm text-blue-600">
              Presenta todos los documentos en original y copia. Los recaudos digitales pueden enviarse previamente a inscripciones@ambrosio-plaza.edu.ve para agilizar el expediente.
            </p>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-lg space-y-4">
            <h2 className="text-xl font-bold text-blue-900">Información útil</h2>
            <ul className="space-y-3 text-sm text-blue-700">
              <li>
                <strong className="text-blue-900">Horarios de atención:</strong> lunes a viernes de 8:00 a.m. a 2:00 p.m.
              </li>
              <li>
                <strong className="text-blue-900">Ubicación de la oficina:</strong> Planta baja del edificio administrativo, al lado de control de estudios.
              </li>
              <li>
                <strong className="text-blue-900">Cuentas bancarias:</strong> Solicítalas al correo oficial para garantizar operaciones seguras.
              </li>
              <li>
                <strong className="text-blue-900">Contacto directo:</strong> 0424-4425694 / inscripciones@ambrosio-plaza.edu.ve
              </li>
              </ul>
          </div>
          <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-blue-400 text-white shadow-xl p-6 flex flex-col justify-between">
            <div className="space-y-3">
              <h2 className="text-2xl font-bold">¿Listo para dar el siguiente paso?</h2>
              <p className="text-sm sm:text-base text-blue-50">
                Reserva tu cita de verificación o escríbenos para resolver cualquier duda. Nuestro equipo docente y administrativo está preparado para recibirte.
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
                href="mailto:inscripciones@ambrosio-plaza.edu.ve"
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

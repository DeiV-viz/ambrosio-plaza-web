'use client';

import { useState, useEffect } from "react";
import { HomeHeader, Welcome, TitleInfo, GenericCard, InstituteSpacesCard } from "./components";

type Contacto = {
  id: number;
  tipo: string;
  valor: string;
  etiqueta: string | null;
};



export default function HomePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [adminSubmenuOpen, setAdminSubmenuOpen] = useState(false);
  const [contactos, setContactos] = useState<Contacto[]>([]);

  useEffect(() => {
    const fetchContactos = async () => {
      try {
        const response = await fetch("/api/contacto");
        const data = await response.json();
        setContactos(data);
      } catch (error) {
        console.error("Error fetching contactos:", error);
      }
    };

    fetchContactos();
  }, []);

  const getContactoPorTipo = (tipo: string) => {
    return contactos.find(c => c.tipo === tipo);
  };

  const telefono = getContactoPorTipo("telefono");
  const email = getContactoPorTipo("email") || contactos.find(c => c.tipo === "email");
  const direccion = getContactoPorTipo("direccion");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600">
      {/* Header */}
      <HomeHeader
        setSidebarOpen={setSidebarOpen}
        sidebarOpen={sidebarOpen}
      />

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-hidden">
        <Welcome />

        {/* Institution Section */}
        <div className="mb-8">
          <TitleInfo title="Conoce Nuestra Institución" />
          <p className="text-blue-200 text-center mb-4">Descubre los espacios que hacen de Ambrosio Plaza un lugar único para el aprendizaje</p>

          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 mb-6">
            <InstituteSpacesCard
              title="Biblioteca"
              description="Un espacio dedicado al conocimiento y la investigación"
              imageUrl="https://picsum.photos/400/300"
            />

            <InstituteSpacesCard
              title="Laboratorios de Ciencias"
              description="Instalaciones equipadas para experimentos y descubrimientos"
              imageUrl="https://picsum.photos/400/301"
            />

            <InstituteSpacesCard
              title="Aulas Reconfortantes"
              description="Espacios diseñados para el aprendizaje activo y la creatividad"
              imageUrl="https://picsum.photos/400/302"
            />



            <InstituteSpacesCard
              title="Instalaciones Deportivas"
              description="Áreas para el desarrollo físico y la práctica deportiva"
              imageUrl="https://picsum.photos/401/300"
            />

            <InstituteSpacesCard
              title="Sala de Computación"
              description="Tecnología de vanguardia para el aprendizaje digital"
              imageUrl="https://picsum.photos/402/300"
            />

            <InstituteSpacesCard
              title="Equipo Docente"
              description="Profesionales comprometidos con la excelencia educativa"
              imageUrl="https://picsum.photos/400/303"
            />
          </div>
          {/* Noticias y Novedades */}
          <div className="mt-10">
            <TitleInfo title="Noticias y Novedades" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Tarjeta 1 */}
              <div className="relative group bg-gradient-to-br from-blue-100 via-white to-blue-200 rounded-2xl shadow-2xl p-8 border-2 border-blue-300 overflow-hidden transition-transform duration-300 hover:scale-[1.03] hover:shadow-blue-400 animate-fade-in">
                <span className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-blue-200 to-blue-400 animate-pulse"></span>
                <h3 className="text-2xl font-extrabold text-blue-900 mb-3 drop-shadow">¡Nueva sala de computación inaugurada!</h3>
                <p className="text-blue-800 mb-4 text-lg">La U.E Ambrosio Plaza ha inaugurado una sala de computación con equipos de tecnologicos para potenciar el aprendizaje digital.</p>
                <span className="text-xs text-blue-500 font-semibold">Publicado: 25/07/2025</span>
                <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-blue-200 to-blue-400 animate-pulse"></span>
                <span className="absolute right-0 top-0 h-full w-1 bg-gradient-to-b from-blue-400 via-blue-200 to-blue-400 animate-pulse"></span>
                <span className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-blue-400 via-blue-200 to-blue-400 animate-pulse"></span>
              </div>
              {/* Tarjeta 2 */}
              <div className="relative group bg-gradient-to-br from-blue-100 via-white to-blue-200 rounded-2xl shadow-2xl p-8 border-2 border-blue-300 overflow-hidden transition-transform duration-300 hover:scale-[1.03] hover:shadow-blue-400 animate-fade-in">
                <span className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-blue-200 to-blue-400 animate-pulse"></span>
                <h3 className="text-2xl font-extrabold text-blue-900 mb-3 drop-shadow">Semana Cultural 2025</h3>
                <p className="text-blue-800 mb-4 text-lg">Del 10 al 14 de octubre se celebrará la Semana Cultural con actividades artísticas, deportivas y académicas para toda la comunidad.</p>
                <span className="text-xs text-blue-500 font-semibold">Publicado: 20/09/2025</span>
                <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-blue-200 to-blue-400 animate-pulse"></span>
                <span className="absolute right-0 top-0 h-full w-1 bg-gradient-to-b from-blue-400 via-blue-200 to-blue-400 animate-pulse"></span>
                <span className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-blue-400 via-blue-200 to-blue-400 animate-pulse"></span>
              </div>
              {/* Tarjeta 3 */}
              <div className="relative group bg-gradient-to-br from-blue-100 via-white to-blue-200 rounded-2xl shadow-2xl p-8 border-2 border-blue-300 overflow-hidden transition-transform duration-300 hover:scale-[1.03] hover:shadow-blue-400 animate-fade-in">
                <span className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-blue-200 to-blue-400 animate-pulse"></span>
                <h3 className="text-2xl font-extrabold text-blue-900 mb-3 drop-shadow">Inscripciones abiertas para el periodo 2025-2026</h3>
                <p className="text-blue-800 mb-4 text-lg">Ya puedes realizar la inscripción para el próximo año escolar. Consulta los requisitos y fechas en la sección de inscripciones.</p>
                <span className="text-xs text-blue-500 font-semibold">Publicado: 15/09/2025</span>
                <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-blue-200 to-blue-400 animate-pulse"></span>
                <span className="absolute right-0 top-0 h-full w-1 bg-gradient-to-b from-blue-400 via-blue-200 to-blue-400 animate-pulse"></span>
                <span className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-blue-400 via-blue-200 to-blue-400 animate-pulse"></span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <TitleInfo title="Acciones rápidas" />
        <div className="sm:-mx-6 md:mx-0 lg:mx-0 mb-8">
          <div className="flex overflow-x-auto snap-x snap-mandatory pb-4 md:grid md:grid-cols-2 md:gap-6 md:overflow-x-visible md:snap-none md:pb-0 lg:grid-cols-4 lg:gap-4 scroll-smooth">
            <GenericCard
              iconName="book"
              title="Materias y cursos"
              description=" Vizualiza las materias asignadas por año académico"
              className="min-w-[85vw] sm:min-w-[45vw] lg:min-w-40 flex-shrink-0 snap-start first:ml-4 sm:first:ml-6 lg:first:ml-0 mr-4 last:mr-4 sm:last:mr-6 lg:last:mr-0 md:min-w-0 md:mr-0 md:first:ml-0 md:last:mr-0"
            />

            <GenericCard
              iconName="calendar"
              title="Fechas de inscripción"
              description="Consulta fechas e informacion de inscripciones y no pierdas la oportunidad de formar parte de nuestra institución"
              className="min-w-[85vw] sm:min-w-[45vw] lg:min-w-40 flex-shrink-0 snap-start first:ml-4 sm:first:ml-6 lg:first:ml-0 mr-4 last:mr-4 sm:last:mr-6 lg:last:mr-0 md:min-w-0 md:mr-0 md:first:ml-0 md:last:mr-0"
            />

            <GenericCard
              iconName="credit-card"
              title="Control de pagos"
              description="Consulta via Online las fechas y montos de tus pagos correspondientes"
              className="min-w-[85vw] sm:min-w-[45vw] lg:min-w-40 flex-shrink-0 snap-start first:ml-4 sm:first:ml-6 lg:first:ml-0 mr-4 last:mr-4 sm:last:mr-6 lg:last:mr-0 md:min-w-0 md:mr-0 md:first:ml-0 md:last:mr-0"
            />

            <GenericCard
              iconName="file-text"
              title="Documentos"
              description="visualiza los requisitos para formar parte de la institucion, en el modulo de inscripciones"
              className="min-w-[85vw] sm:min-w-[45vw] lg:min-w-40 flex-shrink-0 snap-start first:ml-4 sm:first:ml-6 lg:first:ml-0 mr-4 last:mr-4 sm:last:mr-6 lg:last:mr-0 md:min-w-0 md:mr-0 md:first:ml-0 md:last:mr-0"
            />
          </div>
        </div>

        {/* Institutional information */}
        <TitleInfo title="Información institucional" />
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
          <GenericCard
            iconName="target"
            title="Misión"
            description="Formar estudiantes íntegros, responsables y comprometidos con la sociedad, desarrollando sus capacidades intelectuales, físicas y espirituales"
          />

          <GenericCard
            iconName="eye"
            title="Visión"
            description="Ser una institución educativa de referencia en excelencia académica y valores, reconocida por la calidad de sus egresados"
          />

          <GenericCard
            iconName="map-pin"
            title="Contacto"
            description={
              <div>
                {direccion && (
                  <div className="text-sm"><span className="font-bold">Dirección:</span> {direccion.valor}</div>
                )}
                {telefono && (
                  <div className="text-sm"><span className="font-bold">Teléfono:</span> {telefono.valor}</div>
                )}
                {email && (
                  <div className="text-sm"><span className="font-bold">Correo electrónico:</span> {email.valor}</div>
                )}
              </div>
            }
          />
        </div>
      </main>
    </div>
  );
}
'use client'

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

const nombresAnio: Record<number, string> = {
  1: "Primer Año",
  2: "Segundo Año",
  3: "Tercer Año",
  4: "Cuarto Año",
  5: "Quinto Año",
};

type Materia = {
  id: number;
  nombre: string;
  docente: string;
  anio: number;
};

function MateriasContent() {
  const searchParams = useSearchParams();
  const anioParam = searchParams.get('anio');
  const anioSeleccionado = anioParam ? parseInt(anioParam) : null;
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMaterias = async () => {
      setLoading(true);
      try {
        const url = anioSeleccionado 
          ? `/api/materias?anio=${anioSeleccionado}`
          : '/api/materias';
        const response = await fetch(url);
        const data = await response.json();
        setMaterias(data);
      } catch (error) {
        console.error('Error fetching materias:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMaterias();
  }, [anioSeleccionado]);

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 flex items-center justify-center">
  <div className="w-[95vw] max-w-[1800px] h-[88vh] mx-auto p-10 rounded-2xl shadow-2xl bg-white/80 backdrop-blur-lg border border-blue-200 flex flex-col justify-center" style={{marginLeft: '2vw'}}>
        <h1 className="text-3xl font-extrabold text-blue-900 mb-4 text-center drop-shadow">
          {anioSeleccionado ? `Materias - ${nombresAnio[anioSeleccionado]}` : "Materias"}
        </h1>
        {loading && (
          <p className="text-center text-blue-700 mb-8">Cargando materias...</p>
        )}
        {!loading && !anioSeleccionado && (
          <p className="text-center text-blue-700 mb-8">Selecciona un año académico desde el menú lateral</p>
        )}
        {!loading && anioSeleccionado && materias.length === 0 && (
          <p className="text-center text-blue-700 mb-8">No hay materias disponibles para este año</p>
        )}
        {!loading && materias.length > 0 && (
        <div className="overflow-x-auto">
            <table className="w-full text-base text-left text-gray-700 bg-white/90 rounded-2xl shadow-xl border border-blue-100 backdrop-blur-md">
            <thead>
              <tr>
                <th className="py-4 px-6 bg-blue-600/80 text-white text-left text-lg font-semibold border-b border-blue-300">ID</th>
                <th className="py-4 px-6 bg-blue-600/80 text-white text-left text-lg font-semibold border-b border-blue-300">Nombre de Materia</th>
                <th className="py-4 px-6 bg-blue-600/80 text-white text-left text-lg font-semibold border-b border-blue-300">Nombre del Docente</th>
              </tr>              
            </thead>
            <tbody>
              {materias.map((materia, idx) => (
                  <tr key={materia.id} className={`group transition-all duration-75 transform ${idx % 2 === 0 ? 'bg-blue-50/60' : 'bg-white/80'} hover:bg-blue-200/80 hover:scale-[1.01] hover:shadow-lg`}>
                    <td className="py-3 px-6 text-blue-800 font-bold border-b border-blue-100">{materia.id}</td>
                    <td className="py-3 px-6 text-blue-900 font-medium border-b border-blue-100 relative">
                      <span className="relative z-10">{materia.nombre}</span>
                      <span className="absolute left-0 bottom-0 h-1 w-0 bg-blue-400 rounded transition-all duration-75 group-hover:w-full"></span>
                    </td>
                    <td className="py-3 px-6 text-blue-700 border-b border-blue-100 relative">
                      <span className="relative z-10">{materia.docente}</span>
                      <span className="absolute left-0 bottom-0 h-1 w-0 bg-blue-300 rounded transition-all duration-75 group-hover:w-full"></span>
                    </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        )}
      </div>
    </div>
  );
}

export default function MateriasPage() {
  return (
    <Suspense fallback={
      <div className="p-6 min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 flex items-center justify-center">
        <div className="text-blue-900 text-xl">Cargando...</div>
      </div>
    }>
      <MateriasContent />
    </Suspense>
  );
}

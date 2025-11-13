"use client";
import React, { useEffect, useState } from "react";

type Contacto = {
  id: number;
  tipo: string;
  valor: string;
  etiqueta: string | null;
};

export default function ContactoPage() {
  const [contactos, setContactos] = useState<Contacto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContactos = async () => {
      try {
        const response = await fetch("/api/contacto");
        const data = await response.json();
        setContactos(data);
      } catch (error) {
        console.error("Error fetching contactos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchContactos();
  }, []);

  const getContactoPorTipo = (tipo: string) => {
    return contactos.find(c => c.tipo === tipo);
  };

  const telefono = getContactoPorTipo("telefono");
  const emails = contactos.filter(c => c.tipo === "email");
  const direccion = getContactoPorTipo("direccion");
  const redesSociales = contactos.filter(c => c.tipo === "red_social");

  if (loading) {
    return (
      <div className="p-8 min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 flex items-center justify-center">
        <div className="text-blue-900 text-xl">Cargando información...</div>
      </div>
    );
  }

  return (
    <div className="p-8 min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 flex items-center justify-center">
      <div className="max-w-2xl w-full bg-white/90 rounded-3xl shadow-2xl p-10 border-2 border-blue-300 backdrop-blur-lg">
        <h1 className="text-3xl font-extrabold text-blue-900 mb-6 text-center drop-shadow">Contáctanos</h1>
        <div className="mb-8">
          <h2 className="text-lg font-bold text-blue-800 mb-2">Información de contacto</h2>
          <ul className="text-blue-900 space-y-1">
            {telefono && (
              <li><span className="font-semibold">Teléfono:</span> {telefono.valor}</li>
            )}
            {emails.map((email, index) => (
              <li key={email.id}>
                <span className="font-semibold">{email.etiqueta || "Correo"}:</span> {email.valor}
              </li>
            ))}
            {direccion && (
              <li><span className="font-semibold">Dirección:</span> {direccion.valor}</li>
            )}
          </ul>
        </div>
        <div className="mb-8">
          <h2 className="text-lg font-bold text-blue-800 mb-2">Ubicación</h2>
          <div className="rounded-xl overflow-hidden border border-blue-200 shadow mb-3 bg-gray-100">
            <iframe
              src="https://www.google.com/maps?q=Unidad+Educativa+Ambrosio+Plaza,+Calle+Ambrosio+Plaza,+Sector+Coticita,+Güigüe,+Carabobo,+Venezuela&output=embed&hl=es"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación U.E. Ambrosio Plaza"
            ></iframe>
          </div>
          <div className="text-center">
            <a
              href="https://maps.app.goo.gl/gXrj8NtmAQshp4Zt7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-100 shadow-lg hover:shadow-xl"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Ver en Google Maps
            </a>
          </div>
        </div>
        <div className="mb-8">
          <h2 className="text-lg font-bold text-blue-800 mb-2">Redes sociales</h2>
          {redesSociales.length > 0 ? (
            <ul className="text-blue-900 space-y-1">
              {redesSociales.map((red) => (
                <li key={red.id}>
                  <span className="font-semibold">{red.etiqueta || "Red social"}:</span>{" "}
                  <a href={red.valor} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                    {red.valor}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="italic text-blue-700">Actualmente no contamos con perfiles oficiales en redes sociales.</p>
          )}
        </div>
        <div className="bg-blue-600/10 border border-blue-300 rounded-2xl p-6 text-center">
          <h2 className="text-xl font-bold text-blue-900 mb-2">¿Quieres saber más?</h2>
          <p className="text-blue-800">Visítanos en nuestras instalaciones o escríbenos para recibir toda la información que necesitas sobre la Unidad Educativa Ambrosio Plaza.</p>
        </div>
      </div>
    </div>
  );
}

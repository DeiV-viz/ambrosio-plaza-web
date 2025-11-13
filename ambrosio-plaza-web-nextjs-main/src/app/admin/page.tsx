"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  BookOpen, 
  Calendar, 
  CreditCard, 
  FileText, 
  Phone, 
  LogOut,
  Plus,
  Edit,
  Trash2,
  Save,
  X
} from "lucide-react";

type Tab = "materias" | "pagos" | "eventos" | "inscripciones" | "contacto";

export default function AdminPanel() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>("materias");
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [data, setData] = useState<any[]>([]);
  const [editing, setEditing] = useState<number | null>(null);
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    // El middleware ya protege esta ruta, así que si llegamos aquí, la sesión es válida
    // Asumimos que estamos autenticados inmediatamente y verificamos en segundo plano
    setAuthenticated(true);
    setLoading(false);
    
    // Verificar en segundo plano sin bloquear
    checkAuth();
  }, []); // Array vacío = solo se ejecuta una vez

  useEffect(() => {
    // Cargar datos cuando cambia la pestaña y estamos autenticados
    if (authenticated) {
      loadData();
    }
  }, [activeTab, authenticated]);

  const checkAuth = async () => {
    // Verificación en segundo plano, no bloqueante
    // El middleware ya validó la sesión, así que solo confirmamos
    try {
      const response = await fetch("/api/auth/session", {
        method: 'GET',
        credentials: 'include',
        cache: 'no-store',
      });
      
      if (response.ok) {
        const result = await response.json();
        if (!result.authenticated) {
          // Si realmente no está autenticado, redirigir
          // Pero esto no debería pasar porque el middleware nos dejó pasar
          console.warn("Sesión no válida según API, pero middleware permitió acceso");
        }
      }
    } catch (error) {
      // Error de red, ignorar - el middleware ya validó la sesión
      console.error("Error checking auth (no crítico):", error);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { 
      method: "POST",
      credentials: 'include',
    });
    router.push("/auth/login");
    router.refresh();
  };

  const loadData = async () => {
    setLoading(true);
    try {
      let endpoint = "";
      switch (activeTab) {
        case "materias":
          endpoint = "/api/materias";
          break;
        case "pagos":
          endpoint = "/api/pagos";
          break;
        case "eventos":
          endpoint = "/api/eventos";
          break;
        case "inscripciones":
          endpoint = "/api/inscripciones";
          break;
        case "contacto":
          endpoint = "/api/contacto";
          break;
      }
      const response = await fetch(endpoint, {
        credentials: 'include',
        cache: 'no-store',
      });
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item: any) => {
    setEditing(item.id);
    setFormData({ ...item });
  };

  const handleCancel = () => {
    setEditing(null);
    setFormData({});
  };

  const handleSave = async () => {
    try {
      let endpoint = "";
      switch (activeTab) {
        case "materias":
          endpoint = `/api/materias/${editing}`;
          break;
        case "pagos":
          endpoint = `/api/pagos/${editing}`;
          break;
        case "eventos":
          endpoint = `/api/eventos/${editing}`;
          break;
        case "inscripciones":
          endpoint = `/api/inscripciones/${editing}`;
          break;
        case "contacto":
          endpoint = `/api/contacto/${editing}`;
          break;
      }

      let dataToSend = { ...formData };
      
      // Preparar fechas para actualización
      if (activeTab === "eventos" && dataToSend.fecha) {
        if (typeof dataToSend.fecha === 'string' && !dataToSend.fecha.includes('T')) {
          dataToSend.fecha = new Date(dataToSend.fecha + 'T00:00:00').toISOString();
        }
      }
      
      if (activeTab === "pagos" && dataToSend.fechaLimite) {
        if (typeof dataToSend.fechaLimite === 'string' && !dataToSend.fechaLimite.includes('T')) {
          dataToSend.fechaLimite = new Date(dataToSend.fechaLimite + 'T00:00:00').toISOString();
        }
      }
      
      if (activeTab === "inscripciones") {
        if (dataToSend.fechaInicio && typeof dataToSend.fechaInicio === 'string' && !dataToSend.fechaInicio.includes('T')) {
          dataToSend.fechaInicio = new Date(dataToSend.fechaInicio + 'T00:00:00').toISOString();
        }
        if (dataToSend.fechaFin && typeof dataToSend.fechaFin === 'string' && !dataToSend.fechaFin.includes('T')) {
          dataToSend.fechaFin = new Date(dataToSend.fechaFin + 'T00:00:00').toISOString();
        }
      }

      const response = await fetch(endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: 'include',
        body: JSON.stringify(dataToSend),
      });

      if (response.ok) {
        setEditing(null);
        setFormData({});
        await loadData();
      } else {
        const error = await response.json();
        alert(error.error || "Error al guardar. Por favor verifica que todos los campos estén completos.");
      }
    } catch (error) {
      console.error("Error saving:", error);
      alert("Error al guardar. Por favor verifica que todos los campos estén completos y que la fecha sea válida.");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("¿Estás seguro de eliminar este elemento?")) return;

    try {
      let endpoint = "";
      switch (activeTab) {
        case "materias":
          endpoint = `/api/materias/${id}`;
          break;
        case "pagos":
          endpoint = `/api/pagos/${id}`;
          break;
        case "eventos":
          endpoint = `/api/eventos/${id}`;
          break;
        case "inscripciones":
          endpoint = `/api/inscripciones/${id}`;
          break;
        case "contacto":
          endpoint = `/api/contacto/${id}`;
          break;
      }

      const response = await fetch(endpoint, { 
        method: "DELETE",
        credentials: 'include',
      });
      if (response.ok) {
        loadData();
      } else {
        alert("Error al eliminar");
      }
    } catch (error) {
      console.error("Error deleting:", error);
      alert("Error al eliminar");
    }
  };

  const handleCreate = async () => {
    try {
      let endpoint = "";
      let dataToSend = { ...formData };
      
      // Preparar datos según el tipo de tab
      if (activeTab === "eventos" && dataToSend.fecha) {
        // Asegurar que la fecha esté en formato ISO
        if (typeof dataToSend.fecha === 'string' && !dataToSend.fecha.includes('T')) {
          // Si es solo fecha (YYYY-MM-DD), agregar hora
          dataToSend.fecha = new Date(dataToSend.fecha + 'T00:00:00').toISOString();
        }
      }
      
      if (activeTab === "pagos" && dataToSend.fechaLimite) {
        if (typeof dataToSend.fechaLimite === 'string' && !dataToSend.fechaLimite.includes('T')) {
          dataToSend.fechaLimite = new Date(dataToSend.fechaLimite + 'T00:00:00').toISOString();
        }
      }
      
      if (activeTab === "inscripciones") {
        if (dataToSend.fechaInicio && typeof dataToSend.fechaInicio === 'string' && !dataToSend.fechaInicio.includes('T')) {
          dataToSend.fechaInicio = new Date(dataToSend.fechaInicio + 'T00:00:00').toISOString();
        }
        if (dataToSend.fechaFin && typeof dataToSend.fechaFin === 'string' && !dataToSend.fechaFin.includes('T')) {
          dataToSend.fechaFin = new Date(dataToSend.fechaFin + 'T00:00:00').toISOString();
        }
      }
      
      switch (activeTab) {
        case "materias":
          endpoint = "/api/materias";
          break;
        case "pagos":
          endpoint = "/api/pagos";
          break;
        case "eventos":
          endpoint = "/api/eventos";
          break;
        case "inscripciones":
          endpoint = "/api/inscripciones";
          break;
        case "contacto":
          endpoint = "/api/contacto";
          break;
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: 'include',
        body: JSON.stringify(dataToSend),
      });

      if (response.ok) {
        setFormData({});
        await loadData();
      } else {
        const error = await response.json();
        alert(error.error || "Error al crear. Por favor verifica que todos los campos estén completos.");
      }
    } catch (error) {
      console.error("Error creating:", error);
      alert("Error al crear. Por favor verifica que todos los campos estén completos y que la fecha sea válida.");
    }
  };

  // Mostrar loading solo si realmente estamos cargando y no autenticados
  // Si el middleware nos dejó pasar, asumimos que estamos autenticados
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300">
        <div className="text-blue-900 text-xl">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto bg-white/90 rounded-3xl shadow-2xl backdrop-blur-xl p-6 sm:p-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-blue-900 mb-2">
              Panel de Administración
            </h1>
            <p className="text-blue-700">Gestiona el contenido de la página web</p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/"
              className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-semibold hover:bg-blue-200 transition-colors"
            >
              Ver sitio público
            </Link>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Cerrar sesión
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 border-b border-blue-200">
          {[
            { id: "materias" as Tab, label: "Materias", icon: BookOpen },
            { id: "pagos" as Tab, label: "Pagos", icon: CreditCard },
            { id: "eventos" as Tab, label: "Eventos", icon: Calendar },
            { id: "inscripciones" as Tab, label: "Inscripciones", icon: FileText },
            { id: "contacto" as Tab, label: "Contacto", icon: Phone },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-t-lg font-semibold transition-colors flex items-center gap-2 ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white"
                    : "bg-blue-50 text-blue-700 hover:bg-blue-100"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="mt-6">
          {loading ? (
            <div className="text-center py-12 text-blue-700">Cargando datos...</div>
          ) : (
            <>
              {/* Formulario de creación */}
              <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  Crear nuevo
                </h3>
                {renderCreateForm()}
              </div>

              {/* Lista de datos */}
              <div className="space-y-4">
                {data.length === 0 ? (
                  <div className="text-center py-12 text-blue-700">
                    No hay datos disponibles
                  </div>
                ) : (
                  data.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 bg-white rounded-lg border border-blue-200 shadow-sm"
                    >
                      {editing === item.id ? renderEditForm(item) : renderItem(item)}
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );

  function renderCreateForm() {
    const baseForm = (
      <div className="flex gap-2">
        <button
          onClick={handleCreate}
          className="px-4 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          Crear
        </button>
      </div>
    );

    switch (activeTab) {
      case "materias":
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Nombre de la materia"
                value={formData.nombre || ""}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Docente"
                value={formData.docente || ""}
                onChange={(e) => setFormData({ ...formData, docente: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="number"
                placeholder="Año (1-5)"
                min="1"
                max="5"
                value={formData.anio || ""}
                onChange={(e) => setFormData({ ...formData, anio: parseInt(e.target.value) })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            {baseForm}
          </div>
        );
      case "pagos":
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Período"
                value={formData.periodo || ""}
                onChange={(e) => setFormData({ ...formData, periodo: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Concepto"
                value={formData.concepto || ""}
                onChange={(e) => setFormData({ ...formData, concepto: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Monto"
                value={formData.monto || ""}
                onChange={(e) => setFormData({ ...formData, monto: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="date"
                value={formData.fechaLimite ? new Date(formData.fechaLimite).toISOString().split('T')[0] : ""}
                onChange={(e) => setFormData({ ...formData, fechaLimite: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <textarea
                placeholder="Observaciones"
                value={formData.observaciones || ""}
                onChange={(e) => setFormData({ ...formData, observaciones: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent col-span-2"
                rows={2}
              />
            </div>
            {baseForm}
          </div>
        );
      case "eventos":
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Título"
                value={formData.titulo || ""}
                onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="date"
                value={formData.fecha ? (typeof formData.fecha === 'string' ? formData.fecha.split('T')[0] : new Date(formData.fecha).toISOString().split('T')[0]) : ""}
                onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <select
                value={formData.categoria || ""}
                onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Seleccionar categoría</option>
                <option value="Académico">Académico</option>
                <option value="Comunidad">Comunidad</option>
                <option value="Administrativo">Administrativo</option>
                <option value="Especial">Especial</option>
              </select>
              <textarea
                placeholder="Descripción"
                value={formData.descripcion || ""}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent col-span-2"
                rows={2}
              />
            </div>
            {baseForm}
          </div>
        );
      case "inscripciones":
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Período"
                value={formData.periodo || ""}
                onChange={(e) => setFormData({ ...formData, periodo: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Matrícula"
                value={formData.matricula || ""}
                onChange={(e) => setFormData({ ...formData, matricula: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="date"
                placeholder="Fecha inicio"
                value={formData.fechaInicio ? new Date(formData.fechaInicio).toISOString().split('T')[0] : ""}
                onChange={(e) => setFormData({ ...formData, fechaInicio: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="date"
                placeholder="Fecha fin"
                value={formData.fechaFin ? new Date(formData.fechaFin).toISOString().split('T')[0] : ""}
                onChange={(e) => setFormData({ ...formData, fechaFin: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <select
                value={formData.modalidad || ""}
                onChange={(e) => setFormData({ ...formData, modalidad: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Seleccionar modalidad</option>
                <option value="Nuevos ingresos">Nuevos ingresos</option>
                <option value="Regulares">Regulares</option>
                <option value="Traslados">Traslados</option>
                <option value="General">General</option>
              </select>
              <textarea
                placeholder="Descripción"
                value={formData.descripcion || ""}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent col-span-2"
                rows={2}
              />
            </div>
            {baseForm}
          </div>
        );
      case "contacto":
        return (
          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <select
                value={formData.tipo || ""}
                onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Seleccionar tipo</option>
                <option value="telefono">Teléfono</option>
                <option value="email">Email</option>
                <option value="direccion">Dirección</option>
                <option value="red_social">Red Social</option>
              </select>
              <input
                type="text"
                placeholder="Valor"
                value={formData.valor || ""}
                onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Etiqueta (opcional)"
                value={formData.etiqueta || ""}
                onChange={(e) => setFormData({ ...formData, etiqueta: e.target.value })}
                className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent col-span-2"
              />
            </div>
            {baseForm}
          </div>
        );
      default:
        return null;
    }
  }

  function renderEditForm(item: any) {
    return (
      <div className="space-y-3">
        {activeTab === "materias" && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              value={formData.nombre || ""}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              value={formData.docente || ""}
              onChange={(e) => setFormData({ ...formData, docente: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="number"
              min="1"
              max="5"
              value={formData.anio || ""}
              onChange={(e) => setFormData({ ...formData, anio: parseInt(e.target.value) })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        )}
        {activeTab === "pagos" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={formData.periodo || ""}
              onChange={(e) => setFormData({ ...formData, periodo: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              value={formData.concepto || ""}
              onChange={(e) => setFormData({ ...formData, concepto: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              value={formData.monto || ""}
              onChange={(e) => setFormData({ ...formData, monto: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="date"
              value={formData.fechaLimite ? new Date(formData.fechaLimite).toISOString().split('T')[0] : ""}
              onChange={(e) => setFormData({ ...formData, fechaLimite: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <textarea
              value={formData.observaciones || ""}
              onChange={(e) => setFormData({ ...formData, observaciones: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent col-span-2"
              rows={2}
            />
          </div>
        )}
        {activeTab === "eventos" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={formData.titulo || ""}
              onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="date"
              value={formData.fecha ? (typeof formData.fecha === 'string' ? formData.fecha.split('T')[0] : new Date(formData.fecha).toISOString().split('T')[0]) : ""}
              onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <select
              value={formData.categoria || ""}
              onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="Académico">Académico</option>
              <option value="Comunidad">Comunidad</option>
              <option value="Administrativo">Administrativo</option>
              <option value="Especial">Especial</option>
            </select>
            <textarea
              value={formData.descripcion || ""}
              onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent col-span-2"
              rows={2}
            />
          </div>
        )}
        {activeTab === "inscripciones" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={formData.periodo || ""}
              onChange={(e) => setFormData({ ...formData, periodo: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              value={formData.matricula || ""}
              onChange={(e) => setFormData({ ...formData, matricula: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="date"
              value={formData.fechaInicio ? new Date(formData.fechaInicio).toISOString().split('T')[0] : ""}
              onChange={(e) => setFormData({ ...formData, fechaInicio: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="date"
              value={formData.fechaFin ? new Date(formData.fechaFin).toISOString().split('T')[0] : ""}
              onChange={(e) => setFormData({ ...formData, fechaFin: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <select
              value={formData.modalidad || ""}
              onChange={(e) => setFormData({ ...formData, modalidad: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="Nuevos ingresos">Nuevos ingresos</option>
              <option value="Regulares">Regulares</option>
              <option value="Traslados">Traslados</option>
              <option value="General">General</option>
            </select>
            <textarea
              value={formData.descripcion || ""}
              onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent col-span-2"
              rows={2}
            />
          </div>
        )}
        {activeTab === "contacto" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={formData.tipo || ""}
              onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="telefono">Teléfono</option>
              <option value="email">Email</option>
              <option value="direccion">Dirección</option>
              <option value="red_social">Red Social</option>
            </select>
            <input
              type="text"
              value={formData.valor || ""}
              onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              value={formData.etiqueta || ""}
              onChange={(e) => setFormData({ ...formData, etiqueta: e.target.value })}
              className="px-3 py-2 border border-blue-300 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent col-span-2"
            />
          </div>
        )}
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            Guardar
          </button>
          <button
            onClick={handleCancel}
            className="px-4 py-2 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition-colors flex items-center gap-2"
          >
            <X className="w-4 h-4" />
            Cancelar
          </button>
        </div>
      </div>
    );
  }

  function renderItem(item: any) {
    return (
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex-1">
          {activeTab === "materias" && (
            <div>
              <h4 className="font-bold text-blue-900">{item.nombre}</h4>
              <p className="text-blue-700">Docente: {item.docente} | Año: {item.anio}</p>
            </div>
          )}
          {activeTab === "pagos" && (
            <div>
              <h4 className="font-bold text-blue-900">{item.concepto}</h4>
              <p className="text-blue-700">
                {item.periodo} | {item.monto} | Fecha límite: {new Date(item.fechaLimite).toLocaleDateString('es-VE')}
              </p>
            </div>
          )}
          {activeTab === "eventos" && (
            <div>
              <h4 className="font-bold text-blue-900">{item.titulo}</h4>
              <p className="text-blue-700">
                {new Date(item.fecha).toLocaleDateString('es-VE')} | {item.categoria}
              </p>
              <p className="text-sm text-blue-600">{item.descripcion}</p>
            </div>
          )}
          {activeTab === "inscripciones" && (
            <div>
              <h4 className="font-bold text-blue-900">{item.periodo}</h4>
              <p className="text-blue-700">
                {item.modalidad} | Matrícula: {item.matricula}
              </p>
              <p className="text-sm text-blue-600">{item.descripcion}</p>
            </div>
          )}
          {activeTab === "contacto" && (
            <div>
              <h4 className="font-bold text-blue-900">{item.etiqueta || item.tipo}</h4>
              <p className="text-blue-700">{item.valor}</p>
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => handleEdit(item)}
            className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
          >
            <Edit className="w-4 h-4" />
            Editar
          </button>
          <button
            onClick={() => handleDelete(item.id)}
            className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Eliminar
          </button>
        </div>
      </div>
    );
  }
}

import { BarChart3, Book, ChevronDown, ChevronRight, DollarSign, FileStack, Home, Shield, UserCog, UserPlus, Users } from "lucide-react";
import { MapPin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface MenuAsideProps {
    setAdminSubmenuOpen: (open: boolean) => void;
    adminSubmenuOpen: boolean;
    materiasSubmenuOpen: boolean;
    setMateriasSubmenuOpen: (open: boolean) => void;
    sidebarOpen: boolean;
}

const MenuAside: React.FC<MenuAsideProps> = ({ setAdminSubmenuOpen, adminSubmenuOpen, materiasSubmenuOpen, setMateriasSubmenuOpen, sidebarOpen }) => {
    return (
    <aside className={`fixed lg:static w-64 bg-blue-900 border-r border-blue-700/30 min-h-screen p-4 transform transition-transform duration-200 ease-in-out lg:transform-none lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} z-20`}>
            {/* Logo y nombre institucional */}
                                    <div className="flex flex-col items-center mb-8 mt-2 group">
                                            <div className="mb-2 w-16 h-16 rounded-full overflow-hidden bg-white flex items-center justify-center transition-transform duration-100 group-hover:scale-110">
                                                <Image 
                                                    src="/logo-ambrosio-plaza.png" 
                                                    alt="Logo Ambrosio Plaza" 
                                                    width={64} 
                                                    height={64}
                                                    className="object-contain"
                                                />
                                            </div>
                                            <span className="text-xl font-bold text-blue-100 tracking-tight">Ambrosio Plaza</span>
                                    </div>
            <nav className="space-y-2">
                <Link href="/" className="flex items-center gap-3 text-white font-bold hover:bg-blue-800 px-3 py-2 rounded-lg transition-all duration-100 group">
                    <Home className="w-5 h-5 group-hover:scale-125 group-hover:text-yellow-300 transition-all duration-100" />
                    Inicio
                </Link>
                
                {/* Submenú Materias */}
                <div>
                    <button
                        onClick={() => setMateriasSubmenuOpen(!materiasSubmenuOpen)}
                        className="w-full flex items-center justify-between gap-3 text-white font-bold hover:bg-blue-800 px-3 py-2 rounded-lg transition-all duration-100 group"
                    >
                        <div className="flex items-center gap-3">
                            <Book className="w-5 h-5 group-hover:scale-125 group-hover:text-yellow-300 transition-all duration-100" />
                            Materias
                        </div>
                        {materiasSubmenuOpen ? (
                            <ChevronDown className="w-4 h-4 group-hover:scale-110 transition-all duration-100" />
                        ) : (
                            <ChevronRight className="w-4 h-4 group-hover:scale-110 group-hover:translate-x-1 transition-all duration-100" />
                        )}
                    </button>

                    {/* Opciones del submenú de años */}
                    <div className={`ml-6 mt-2 space-y-1 overflow-hidden transition-all duration-200 ease-in-out ${materiasSubmenuOpen
                        ? 'max-h-96 opacity-100 transform translate-y-0'
                        : 'max-h-0 opacity-0 transform -translate-y-2'
                        }`}>
                        <Link href="/materias?anio=1" className="flex items-center gap-3 text-blue-300 hover:bg-blue-800/30 px-3 py-2 rounded-lg transition-all duration-100 text-sm group">
                            <span className="group-hover:text-yellow-300 transition-colors duration-100">Primer Año</span>
                        </Link>
                        <Link href="/materias?anio=2" className="flex items-center gap-3 text-blue-300 hover:bg-blue-800/30 px-3 py-2 rounded-lg transition-all duration-100 text-sm group">
                            <span className="group-hover:text-yellow-300 transition-colors duration-100">Segundo Año</span>
                        </Link>
                        <Link href="/materias?anio=3" className="flex items-center gap-3 text-blue-300 hover:bg-blue-800/30 px-3 py-2 rounded-lg transition-all duration-100 text-sm group">
                            <span className="group-hover:text-yellow-300 transition-colors duration-100">Tercer Año</span>
                        </Link>
                        <Link href="/materias?anio=4" className="flex items-center gap-3 text-blue-300 hover:bg-blue-800/30 px-3 py-2 rounded-lg transition-all duration-100 text-sm group">
                            <span className="group-hover:text-yellow-300 transition-colors duration-100">Cuarto Año</span>
                        </Link>
                        <Link href="/materias?anio=5" className="flex items-center gap-3 text-blue-300 hover:bg-blue-800/30 px-3 py-2 rounded-lg transition-all duration-100 text-sm group">
                            <span className="group-hover:text-yellow-300 transition-colors duration-100">Quinto Año</span>
                        </Link>
                    </div>
                </div>
                <Link href="/inscripciones" className="flex items-center gap-3 text-white font-bold hover:bg-blue-800 px-3 py-2 rounded-lg transition-all duration-100 group">
                    <UserPlus className="w-5 h-5 group-hover:scale-125 group-hover:text-yellow-300 transition-all duration-100" />
                    Inscripciones
                </Link>
                <Link href="/pagos" className="flex items-center gap-3 text-white font-bold hover:bg-blue-800 px-3 py-2 rounded-lg transition-all duration-100 group">
                    <DollarSign className="w-5 h-5 group-hover:scale-125 group-hover:text-yellow-300 transition-all duration-100" />
                    Pagos
                </Link>
                <Link href="/contacto" className="flex items-center gap-3 text-white font-bold hover:bg-blue-800 px-3 py-2 rounded-lg transition-all duration-100 group">
                    <MapPin className="w-5 h-5 group-hover:scale-125 group-hover:text-yellow-300 transition-all duration-100" />
                    Contáctanos
                </Link>
                <Link href="/calendario" className="flex items-center gap-3 text-white font-bold hover:bg-blue-800 px-3 py-2 rounded-lg transition-all duration-100 group">
                    <BarChart3 className="w-5 h-5 group-hover:scale-125 group-hover:text-yellow-300 transition-all duration-100" />
                    Calendario
                </Link>

                {/* Submenú Administradores */}
                <div>
                    <button
                        onClick={() => setAdminSubmenuOpen(!adminSubmenuOpen)}
                        className="w-full flex items-center justify-between gap-3 text-blue-200 hover:bg-blue-800/50 px-3 py-2 rounded-lg transition-all duration-100 group"
                    >
                        <div className="flex items-center gap-3">
                            <Users className="w-5 h-5 group-hover:scale-125 group-hover:text-yellow-300 transition-all duration-100" />
                            Administradores
                        </div>
                        {adminSubmenuOpen ? (
                            <ChevronDown className="w-4 h-4 group-hover:scale-110 transition-all duration-100" />
                        ) : (
                            <ChevronRight className="w-4 h-4 group-hover:scale-110 group-hover:translate-x-1 transition-all duration-100" />
                        )}
                    </button>

                    {/* Opciones del submenú */}
                    <div className={`ml-6 mt-2 space-y-1 overflow-hidden transition-all duration-200 ease-in-out ${adminSubmenuOpen
                        ? 'max-h-32 opacity-100 transform translate-y-0'
                        : 'max-h-0 opacity-0 transform -translate-y-2'
                        }`}>
                        <Link href="/admin" className="flex items-center gap-3 text-blue-300 hover:bg-blue-800/30 px-3 py-2 rounded-lg transition-all duration-100 text-sm group">
                            <Shield className="w-4 h-4 group-hover:scale-125 group-hover:text-yellow-300 transition-all duration-100" />
                            Panel de Administración
                        </Link>
                    </div>
                </div>
            </nav>
        </aside>
    );
}

export default MenuAside;
import { Menu, Shield, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface HomeHeaderProps {
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
}

const HomeHeader: React.FC<HomeHeaderProps> = ({ setSidebarOpen, sidebarOpen }) => {
    return (
        <header className="bg-blue-900/50 backdrop-blur-sm border-b border-blue-700/30 px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 sm:gap-4">
                    <button
                        className="lg:hidden text-white p-2 hover:bg-blue-800/50 rounded-lg transition-colors"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                    <div className="hidden sm:flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full flex items-center justify-center overflow-hidden bg-white">
                            <Image 
                                src="/logo-ambrosio-plaza.png" 
                                alt="Logo Ambrosio Plaza" 
                                width={56} 
                                height={56}
                                className="object-contain"
                            />
                        </div>
                        <div>
                            <h2 className="text-white text-2xl font-semibold">Unidad Educativa Ambrosio Plaza</h2>
                            <p className="text-blue-200 text-sm">Sistema Web</p>
                        </div>
                    </div>
                </div>
                <div className="hidden md:block">
                    <Link href="/auth/login" className="bg-blue-800 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors group">
                        <Shield className="w-6 h-6 group-hover:scale-125 group-hover:text-yellow-300 transition-all duration-200" />
                        Acceso Administrativo
                    </Link>
                </div>
                <div className="xs:block md:hidden">
                    <button>
                        <Shield className="w-6 h-6 group-hover:scale-125 group-hover:text-yellow-300 transition-all duration-200" />
                        
                    </button>
                </div>
            </div>
        </header>
    );
}

export default HomeHeader;
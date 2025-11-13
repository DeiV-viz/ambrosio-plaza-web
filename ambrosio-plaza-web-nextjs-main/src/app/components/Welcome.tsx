import { BookOpen, GraduationCap, Users } from "lucide-react";

const Welcome = () => {
    return (
        <div className="bg-gradient-to-r from-blue-600/80 to-blue-500/80 backdrop-blur-sm rounded-2xl p-8 mb-8 text-white text-center">
            <h1 className="text-md md:text-4xl font-bold mb-4">Bienvenidos a este espacio digital de la U.E "Ambrosio Plaza" </h1>
            <p className="text-sm md:text-lg text-blue-100 mb-4 md:mb-8">Observa de manera eficiente toda la información académica y administrativa de la institución</p>

            {/* Stats */}
            <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                <div className="text-center">
                    <Users className="w-8 h-8 md:w-12 h-12 mx-auto mb-2 text-blue-200" />
                    <div className="md:text-3xl font-bold">300</div>
                    <div className="text-sm md:text-lg text-blue-200">Estudiantes</div>
                </div>
                <div className="text-center">
                    <GraduationCap className="w-8 h-8 md:w-12 h-12 mx-auto mb-2 text-blue-200" />
                    <div className="md:text-3xl font-bold">30</div>
                    <div className="text-sm md:text-lg text-blue-200">Docentes</div>
                </div>
                <div className="text-center">
                    <BookOpen className="w-8 h-8 md:w-12 h-12 mx-auto mb-2 text-blue-200" />
                    <div className="md:text-3xl font-bold">12</div>
                    <div className="text-sm md:text-lg text-blue-200">Materias</div>
                </div>
            </div>
        </div>
    );
}

export default Welcome;
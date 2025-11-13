'use client'

interface InstituteSpacesCardProps {
    title: string;
    description?: string;
    imageUrl: string;
}

const InstituteSpacesCard: React.FC<InstituteSpacesCardProps> = ({ title, description, imageUrl }) => {
    return (
        // Contenedor principal de la tarjeta
        <div className="
            relative                         /* Permite posicionar elementos internos de forma absoluta */
            overflow-hidden                  /* Oculta cualquier contenido que se salga de los bordes redondeados */
            rounded-lg                       /* Bordes redondeados para toda la tarjeta */
            cursor-pointer
            group                            /* Habilita el comportamiento de hover de grupo en Tailwind */
            w-full                           /* Por defecto, ocupa el 100% del ancho de su padre */
            
            h-60                             /* Altura fija para la tarjeta */
            mx-auto                          /* Centra el div horizontalmente dentro de su contenedor padre */
            flex                             /* Usa flexbox para que si hay padding, el contenido se adapte */
            flex-col                         /* Asegura que el contenido interno se apile verticalmente si fuera necesario */
            justify-center                   /* Centra el contenido verticalmente si es menor que la altura del div */
            items-center                     /* Centra el contenido horizontalmente si es menor que el ancho del div */
        ">
            {/* Imagen de fondo */}
            <img
                src={imageUrl}
                alt={title}
                className="
                    absolute                 /* Posiciona la imagen para que ocupe todo el div padre */
                    inset-0                  /* Top, right, bottom, left a 0 */
                    w-full                   /* Ancho completo */
                    h-full                   /* Altura completa */
                    object-cover             /* Asegura que la imagen cubra el área sin distorsionarse */
                    transition-all           /* Suaviza todas las transiciones */
                    duration-300             /* Duración de la transición */
                    group-hover:scale-105    /* Ligeramente más grande al hacer hover para un efecto visual */
                    group-hover:brightness-50 /* Oscurece la imagen al hacer hover */
                "
            />

            {/* Overlay para el contenido y el oscurecimiento */}
            <div className="
                absolute                     /* Posiciona el overlay para que ocupe todo el div padre */
                inset-0                      /* Top, right, bottom, left a 0 */
                flex                         /* Usa flexbox para centrar el contenido */
                flex-col                     /* Dispone los elementos en columna */
                justify-center               /* Centra verticalmente */
                items-center                 /* Centra horizontalmente */
                p-4                          /* Espaciado interno */
                sm:bg-black/50                  /* Fondo negro semi-transparente que inicialmente oculta el texto */
                sm:opacity-0                    /* Inicialmente invisible */
                group-hover:opacity-100      /* Se vuelve completamente visible al hacer hover */
                transition-opacity           /* Suaviza la transición de opacidad */
                duration-300                 /* Duración de la transición */
                text-white                   /* Asegura que el texto dentro de este div sea blanco por defecto */
            ">
                {/* Título */}
                <h3 className="sm:hidden font-bold text-2xl text-outline-black-xs-only">
                    {title}
                </h3>
                <h3 className="hidden sm:inline font-bold text-2xl">
                    {title}
                </h3>
                {/* Descripción (solo si existe) */}
                {description && (
                    <div>
                        <p className="
                            sm:hidden
                            text-xl
                            text-center
                            text-outline-black-xs-only
                        ">
                            {description}
                        </p>
                        <p className="
                            hidden sm:inline
                            text-md
                            text-center
                        ">
                            {description}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default InstituteSpacesCard;
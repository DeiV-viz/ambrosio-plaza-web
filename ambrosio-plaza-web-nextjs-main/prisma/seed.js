const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...');

  // Crear administrador por defecto
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.admin.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: hashedPassword,
      email: 'admin@ambrosio-plaza.edu.ve',
      nombre: 'Administrador Principal',
      activo: true,
    },
  });
  console.log('✅ Administrador creado:', admin.username);

  // Crear materias por año
  const materiasData = [
    // Primer Año
    { anio: 1, materias: [
      { nombre: 'Castellano', docente: 'Prof. María González' },
      { nombre: 'Inglés', docente: 'Prof. Grendel Muñoz' },
      { nombre: 'Matemáticas', docente: 'Prof. Juan Pérez' },
      { nombre: 'Educación Física', docente: 'Prof. Luis Fernández' },
      { nombre: 'Ciencias de la Tierra', docente: 'Prof. Carlos Rodríguez' },
      { nombre: 'GHC', docente: 'Prof. Rubí Ojeda' },
      { nombre: 'Orientación y Convivencia', docente: 'Prof. Carmen López' },
    ]},
    // Segundo Año
    { anio: 2, materias: [
      { nombre: 'Castellano', docente: 'Prof. María González' },
      { nombre: 'Inglés', docente: 'Prof. Grendel Muñoz' },
      { nombre: 'Matemáticas', docente: 'Prof. Juan Pérez' },
      { nombre: 'Educación Física', docente: 'Prof. Luis Fernández' },
      { nombre: 'Ciencias de la Tierra', docente: 'Prof. Carlos Rodríguez' },
      { nombre: 'GHC', docente: 'Prof. Rubí Ojeda' },
      { nombre: 'Orientación y Convivencia', docente: 'Prof. Carmen López' },
    ]},
    // Tercer Año
    { anio: 3, materias: [
      { nombre: 'Castellano', docente: 'Prof. María González' },
      { nombre: 'Inglés', docente: 'Prof. Grendel Muñoz' },
      { nombre: 'Matemáticas', docente: 'Prof. Juan Pérez' },
      { nombre: 'Educación Física', docente: 'Prof. Luis Fernández' },
      { nombre: 'Ciencias de la Tierra', docente: 'Prof. Carlos Rodríguez' },
      { nombre: 'GHC', docente: 'Prof. Rubí Ojeda' },
      { nombre: 'Orientación y Convivencia', docente: 'Prof. Carmen López' },
      { nombre: 'Física', docente: 'Prof. Miguel Hernández' },
      { nombre: 'Química', docente: 'Prof. Laura Torres' },
      { nombre: 'Biología', docente: 'Prof. Juli González' },
    ]},
    // Cuarto Año
    { anio: 4, materias: [
      { nombre: 'Castellano', docente: 'Prof. María González' },
      { nombre: 'Inglés', docente: 'Prof. Grendel Muñoz' },
      { nombre: 'Matemáticas', docente: 'Prof. Juan Pérez' },
      { nombre: 'Educación Física', docente: 'Prof. Luis Fernández' },
      { nombre: 'Ciencias de la Tierra', docente: 'Prof. Carlos Rodríguez' },
      { nombre: 'GHC', docente: 'Prof. Rubí Ojeda' },
      { nombre: 'Orientación y Convivencia', docente: 'Prof. Carmen López' },
      { nombre: 'Física', docente: 'Prof. Miguel Hernández' },
      { nombre: 'Química', docente: 'Prof. Laura Torres' },
      { nombre: 'Biología', docente: 'Prof. Juli González' },
      { nombre: 'FSN/Pre-militar', docente: 'Prof. Roberto Díaz' },
      { nombre: 'Orientación para el Trabajo a Futuro', docente: 'Prof. Daniel Morales' },
    ]},
    // Quinto Año
    { anio: 5, materias: [
      { nombre: 'Castellano', docente: 'Prof. Patricia Ramírez' },
      { nombre: 'Inglés', docente: 'Prof. Grendel Muñoz' },
      { nombre: 'Matemáticas', docente: 'Prof. Andrés Mendoza' },
      { nombre: 'Educación Física', docente: 'Prof. Luis Fernández' },
      { nombre: 'Ciencias de la Tierra', docente: 'Prof. Carlos Rodríguez' },
      { nombre: 'GHC', docente: 'Prof. Rubí Ojeda' },
      { nombre: 'Orientación y Convivencia', docente: 'Prof. Carmen López' },
      { nombre: 'Física', docente: 'Prof. Eduardo Vargas' },
      { nombre: 'Química', docente: 'Prof. Laura Torres' },
      { nombre: 'Biología', docente: 'Prof. Sofía Herrera' },
      { nombre: 'FSN/Pre-militar', docente: 'Prof. Roberto Díaz' },
      { nombre: 'Orientación para el Trabajo a Futuro', docente: 'Prof. Daniel Morales' },
    ]},
  ];

  for (const { anio, materias } of materiasData) {
    for (const materia of materias) {
      await prisma.materia.upsert({
        where: { id: 0 }, // Esto fallará, así que siempre creará
        update: {},
        create: {
          nombre: materia.nombre,
          docente: materia.docente,
          anio: anio,
          activa: true,
        },
      });
    }
  }
  console.log('✅ Materias creadas');

  // Crear pagos
  const pagosData = [
    {
      periodo: '2025-2026',
      concepto: 'Matrícula/Inscripción',
      monto: '$110',
      fechaLimite: new Date('2025-09-17'),
      observaciones: 'Pago único al inicio del año escolar.',
    },
    {
      periodo: '2025-2026',
      concepto: 'Mensualidad septiembre',
      monto: '$50',
      fechaLimite: new Date('2025-09-19'),
      observaciones: 'Pago correspondiente al mes de septiembre.',
    },
    {
      periodo: '2025-2026',
      concepto: 'Mensualidad octubre',
      monto: '$50',
      fechaLimite: new Date('2025-10-10'),
      observaciones: 'Pago correspondiente al mes de octubre.',
    },
    {
      periodo: '2025-2026',
      concepto: 'Mensualidad noviembre',
      monto: '$50',
      fechaLimite: new Date('2025-11-10'),
      observaciones: 'Pago correspondiente al mes de noviembre.',
    },
    {
      periodo: '2025-2026',
      concepto: 'Mensualidad diciembre',
      monto: '$50',
      fechaLimite: new Date('2025-11-28'),
      observaciones: 'Pago correspondiente al mes de diciembre.',
    },
  ];

  for (const pago of pagosData) {
    await prisma.pago.create({
      data: pago,
    });
  }
  console.log('✅ Pagos creados');

  // Crear eventos del calendario
  const eventosData = [
    {
      fecha: new Date(2025, 7, 26), // Agosto 26
      titulo: 'Plan vacacional Ambrosio Plaza',
      descripcion: 'Jornadas recreativas y culturales durante el receso escolar.',
      categoria: 'Comunidad',
    },
    {
      fecha: new Date(2025, 8, 9), // Septiembre 9
      titulo: 'Reinicio de actividades académicas',
      descripcion: 'Regreso a clases con agenda de bienvenida y ruta de repaso.',
      categoria: 'Académico',
    },
    {
      fecha: new Date(2025, 9, 14), // Octubre 14
      titulo: 'Encuentro de familias y representantes',
      descripcion: 'Espacio formativo para fortalecer la participación familiar.',
      categoria: 'Comunidad',
    },
    {
      fecha: new Date(2025, 10, 7), // Noviembre 7
      titulo: 'Expo Ciencia y Tecnología escolar',
      descripcion: 'Muestra de proyectos STEAM y experiencias innovadoras.',
      categoria: 'Especial',
    },
    {
      fecha: new Date(2025, 10, 28), // Noviembre 28
      titulo: 'Ensayo general de actos navideños',
      descripcion: 'Montaje final de corales, coreografías y logística navideña.',
      categoria: 'Administrativo',
    },
    {
      fecha: new Date(2025, 10, 30), // Noviembre 30
      titulo: 'Feria navideña solidaria',
      descripcion: 'Bazar comunitario y jornada de recolección de donativos.',
      categoria: 'Comunidad',
    },
    {
      fecha: new Date(2025, 11, 2), // Diciembre 2
      titulo: 'Encendido de luces navideñas',
      descripcion: 'Acto simbólico que da inicio a la temporada decembrina.',
      categoria: 'Especial',
    },
    {
      fecha: new Date(2025, 11, 5), // Diciembre 5
      titulo: 'Ruta de aguinaldos estudiantil',
      descripcion: 'Recorrido musical por la comunidad con coros y parrandas.',
      categoria: 'Comunidad',
    },
    {
      fecha: new Date(2025, 11, 10), // Diciembre 10
      titulo: 'Misa de aguinaldos y compartir navideño',
      descripcion: 'Celebración litúrgica seguida de convivencias por grado.',
      categoria: 'Especial',
    },
    {
      fecha: new Date(2025, 11, 12), // Diciembre 12
      titulo: 'Entrega de obsequios solidarios',
      descripcion: 'Programa de apoyo a estudiantes y familias de la institución.',
      categoria: 'Administrativo',
    },
    {
      fecha: new Date(2025, 11, 15), // Diciembre 15
      titulo: 'Gran gala navideña Ambrosio Plaza',
      descripcion: 'Presentaciones artísticas y danzas típicas de fin de año.',
      categoria: 'Especial',
    },
  ];

  for (const evento of eventosData) {
    await prisma.evento.create({
      data: evento,
    });
  }
  console.log('✅ Eventos creados');

  // Crear períodos de inscripción
  const periodosData = [
    {
      periodo: '2025-2026',
      fechaInicio: new Date('2025-09-18'),
      fechaFin: new Date('2025-10-18'),
      matricula: '$150',
      descripcion: 'Proceso regular para estudiantes nuevos y regulares del periodo 2025-2026.',
      modalidad: 'General',
    },
    {
      periodo: '2025 - Ingresos extraordinarios',
      fechaInicio: new Date('2025-10-22'),
      fechaFin: new Date('2025-10-25'),
      matricula: '$125',
      descripcion: 'Cupo limitado para traslados autorizados por zona educativa.',
      modalidad: 'Traslados',
    },
    {
      periodo: '2024-2025',
      fechaInicio: new Date('2024-09-18'),
      fechaFin: new Date('2024-10-19'),
      matricula: '$95',
      descripcion: 'Periodo concluido. Revisión de expedientes y actualización administrativa.',
      modalidad: 'General',
    },
  ];

  for (const periodo of periodosData) {
    await prisma.periodoInscripcion.create({
      data: periodo,
    });
  }
  console.log('✅ Períodos de inscripción creados');

  // Crear requisitos de inscripción
  const requisitosData = {
    'Nuevos ingresos': [
      'Partida de nacimiento original y copia',
      'Cédula de identidad del representante y del estudiante (si aplica)',
      'Constancia de residencia actualizada',
      'Dos fotos tipo carnet fondo blanco',
      'Constancia de culminación del nivel anterior',
      'Pago de matrícula y primera mensualidad',
    ],
    'Regulares': [
      'Planilla de reinscripción firmada',
      'Solvencia de biblioteca y control de equipos',
      'Constancia de notas del lapso anterior',
      'Actualización de datos personales (formato digital)',
      'Pago de matrícula anual',
    ],
    'Traslados': [
      'Carta de buena conducta y récord disciplinario',
      'Constancia de promoción emitida por la institución de origen',
      'Certificado de vacunas actualizado',
      'Informe psicopedagógico (si aplica)',
      'Autorización de la zona educativa',
      'Pago de matrícula y tasa administrativa',
    ],
  };

  for (const [categoria, requisitos] of Object.entries(requisitosData)) {
    requisitos.forEach((descripcion, index) => {
      prisma.requisitoInscripcion.create({
        data: {
          categoria,
          descripcion,
          orden: index,
          activo: true,
        },
      });
    });
  }
  console.log('✅ Requisitos de inscripción creados');

  // Crear información de contacto
  const contactosData = [
    { tipo: 'telefono', valor: '0424-4425694', etiqueta: 'Teléfono principal', orden: 0 },
    { tipo: 'email', valor: 'info@ambrosio-plaza.edu.ve', etiqueta: 'Correo general', orden: 0 },
    { tipo: 'email', valor: 'inscripciones@ambrosio-plaza.edu.ve', etiqueta: 'Correo de inscripciones', orden: 1 },
    { tipo: 'email', valor: 'pagos@ambrosio-plaza.edu.ve', etiqueta: 'Correo de pagos', orden: 2 },
    { tipo: 'direccion', valor: 'Calle Ambrosio Plaza, Sector Coticita, Municipio Carlos Arvelo, Parroquia Güigüe, Carabobo, Venezuela', etiqueta: 'Dirección principal', orden: 0 },
    { tipo: 'red_social', valor: 'https://www.instagram.com/ueambrosioplaza?igsh=MXRtNXBhNHg1djUyOA==', etiqueta: 'Instagram', orden: 0 },
  ];

  for (const contacto of contactosData) {
    await prisma.contacto.create({
      data: contacto,
    });
  }
  console.log('✅ Información de contacto creada');

  console.log('🎉 Seed completado exitosamente!');
}

main()
  .catch((e) => {
    console.error('❌ Error en el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


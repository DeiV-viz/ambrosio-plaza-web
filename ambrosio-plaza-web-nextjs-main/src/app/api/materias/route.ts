import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

// GET - Obtener todas las materias (público)
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const anio = searchParams.get('anio');
    
    const where: any = { activa: true };
    if (anio) {
      where.anio = parseInt(anio);
    }

    const materias = await prisma.materia.findMany({
      where,
      orderBy: [{ anio: 'asc' }, { nombre: 'asc' }],
    });

    return NextResponse.json(materias, { status: 200 });
  } catch (error) {
    console.error('Error al obtener materias:', error);
    return NextResponse.json(
      { error: 'Error al obtener materias' },
      { status: 500 }
    );
  }
}

// POST - Crear nueva materia (requiere autenticación)
export async function POST(request: NextRequest) {
  try {
    await requireAuth(request);
    
    const body = await request.json();
    const { nombre, docente, anio } = body;

    if (!nombre || !docente || !anio) {
      return NextResponse.json(
        { error: 'Nombre, docente y año son requeridos' },
        { status: 400 }
      );
    }

    const materia = await prisma.materia.create({
      data: {
        nombre,
        docente,
        anio: parseInt(anio),
        activa: true,
      },
    });

    return NextResponse.json(materia, { status: 201 });
  } catch (error: any) {
    if (error.message === 'No autenticado' || error.message === 'Usuario no encontrado o inactivo') {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }
    console.error('Error al crear materia:', error);
    return NextResponse.json(
      { error: 'Error al crear materia' },
      { status: 500 }
    );
  }
}


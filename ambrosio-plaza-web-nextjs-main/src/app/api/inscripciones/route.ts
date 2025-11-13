import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

// GET - Obtener todos los períodos de inscripción (público)
export async function GET(request: NextRequest) {
  try {
    const periodos = await prisma.periodoInscripcion.findMany({
      where: { activo: true },
      orderBy: { fechaInicio: 'desc' },
    });

    return NextResponse.json(periodos, { status: 200 });
  } catch (error) {
    console.error('Error al obtener períodos de inscripción:', error);
    return NextResponse.json(
      { error: 'Error al obtener períodos de inscripción' },
      { status: 500 }
    );
  }
}

// POST - Crear nuevo período de inscripción (requiere autenticación)
export async function POST(request: NextRequest) {
  try {
    await requireAuth(request);
    
    const body = await request.json();
    const { periodo, fechaInicio, fechaFin, matricula, descripcion, modalidad } = body;

    if (!periodo || !fechaInicio || !fechaFin || !matricula || !descripcion || !modalidad) {
      return NextResponse.json(
        { error: 'Todos los campos son requeridos' },
        { status: 400 }
      );
    }

    const periodoInscripcion = await prisma.periodoInscripcion.create({
      data: {
        periodo,
        fechaInicio: new Date(fechaInicio),
        fechaFin: new Date(fechaFin),
        matricula,
        descripcion,
        modalidad,
        activo: true,
      },
    });

    return NextResponse.json(periodoInscripcion, { status: 201 });
  } catch (error: any) {
    if (error.message === 'No autenticado' || error.message === 'Usuario no encontrado o inactivo') {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }
    console.error('Error al crear período de inscripción:', error);
    return NextResponse.json(
      { error: 'Error al crear período de inscripción' },
      { status: 500 }
    );
  }
}


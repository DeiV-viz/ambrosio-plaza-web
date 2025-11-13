import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

// GET - Obtener todos los eventos (público)
export async function GET(request: NextRequest) {
  try {
    const eventos = await prisma.evento.findMany({
      where: { activo: true },
      orderBy: { fecha: 'asc' },
    });

    return NextResponse.json(eventos, { status: 200 });
  } catch (error) {
    console.error('Error al obtener eventos:', error);
    return NextResponse.json(
      { error: 'Error al obtener eventos' },
      { status: 500 }
    );
  }
}

// POST - Crear nuevo evento (requiere autenticación)
export async function POST(request: NextRequest) {
  try {
    await requireAuth(request);
    
    const body = await request.json();
    const { fecha, titulo, descripcion, categoria } = body;

    if (!fecha || !titulo || !descripcion || !categoria) {
      return NextResponse.json(
        { error: 'Fecha, título, descripción y categoría son requeridos' },
        { status: 400 }
      );
    }

    const evento = await prisma.evento.create({
      data: {
        fecha: new Date(fecha),
        titulo,
        descripcion,
        categoria,
        activo: true,
      },
    });

    return NextResponse.json(evento, { status: 201 });
  } catch (error: any) {
    if (error.message === 'No autenticado' || error.message === 'Usuario no encontrado o inactivo') {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }
    console.error('Error al crear evento:', error);
    return NextResponse.json(
      { error: 'Error al crear evento' },
      { status: 500 }
    );
  }
}


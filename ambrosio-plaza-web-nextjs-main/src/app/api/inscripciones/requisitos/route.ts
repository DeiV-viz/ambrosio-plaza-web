import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

// GET - Obtener requisitos por categoría (público)
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const categoria = searchParams.get('categoria');
    
    const where: any = { activo: true };
    if (categoria) {
      where.categoria = categoria;
    }

    const requisitos = await prisma.requisitoInscripcion.findMany({
      where,
      orderBy: [{ categoria: 'asc' }, { orden: 'asc' }],
    });

    return NextResponse.json(requisitos, { status: 200 });
  } catch (error) {
    console.error('Error al obtener requisitos:', error);
    return NextResponse.json(
      { error: 'Error al obtener requisitos' },
      { status: 500 }
    );
  }
}

// POST - Crear nuevo requisito (requiere autenticación)
export async function POST(request: NextRequest) {
  try {
    await requireAuth(request);
    
    const body = await request.json();
    const { categoria, descripcion, orden } = body;

    if (!categoria || !descripcion) {
      return NextResponse.json(
        { error: 'Categoría y descripción son requeridos' },
        { status: 400 }
      );
    }

    const requisito = await prisma.requisitoInscripcion.create({
      data: {
        categoria,
        descripcion,
        orden: orden || 0,
        activo: true,
      },
    });

    return NextResponse.json(requisito, { status: 201 });
  } catch (error: any) {
    if (error.message === 'No autenticado' || error.message === 'Usuario no encontrado o inactivo') {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }
    console.error('Error al crear requisito:', error);
    return NextResponse.json(
      { error: 'Error al crear requisito' },
      { status: 500 }
    );
  }
}


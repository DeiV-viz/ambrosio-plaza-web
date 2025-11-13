import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

// GET - Obtener información de contacto (público)
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const tipo = searchParams.get('tipo');
    
    const where: any = { activo: true };
    if (tipo) {
      where.tipo = tipo;
    }

    const contactos = await prisma.contacto.findMany({
      where,
      orderBy: [{ tipo: 'asc' }, { orden: 'asc' }],
    });

    return NextResponse.json(contactos, { status: 200 });
  } catch (error) {
    console.error('Error al obtener contacto:', error);
    return NextResponse.json(
      { error: 'Error al obtener contacto' },
      { status: 500 }
    );
  }
}

// POST - Crear nueva información de contacto (requiere autenticación)
export async function POST(request: NextRequest) {
  try {
    await requireAuth(request);
    
    const body = await request.json();
    const { tipo, valor, etiqueta, orden } = body;

    if (!tipo || !valor) {
      return NextResponse.json(
        { error: 'Tipo y valor son requeridos' },
        { status: 400 }
      );
    }

    const contacto = await prisma.contacto.create({
      data: {
        tipo,
        valor,
        etiqueta: etiqueta || null,
        orden: orden || 0,
        activo: true,
      },
    });

    return NextResponse.json(contacto, { status: 201 });
  } catch (error: any) {
    if (error.message === 'No autenticado' || error.message === 'Usuario no encontrado o inactivo') {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }
    console.error('Error al crear contacto:', error);
    return NextResponse.json(
      { error: 'Error al crear contacto' },
      { status: 500 }
    );
  }
}


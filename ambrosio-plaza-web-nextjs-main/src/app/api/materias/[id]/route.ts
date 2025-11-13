import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

// GET - Obtener una materia por ID (público)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const materia = await prisma.materia.findUnique({
      where: { id: parseInt(id) },
    });

    if (!materia) {
      return NextResponse.json(
        { error: 'Materia no encontrada' },
        { status: 404 }
      );
    }

    return NextResponse.json(materia, { status: 200 });
  } catch (error) {
    console.error('Error al obtener materia:', error);
    return NextResponse.json(
      { error: 'Error al obtener materia' },
      { status: 500 }
    );
  }
}

// PUT - Actualizar materia (requiere autenticación)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    
    const { id } = await params;
    const body = await request.json();
    const { nombre, docente, anio, activa } = body;

    const materia = await prisma.materia.update({
      where: { id: parseInt(id) },
      data: {
        ...(nombre && { nombre }),
        ...(docente && { docente }),
        ...(anio && { anio: parseInt(anio) }),
        ...(typeof activa === 'boolean' && { activa }),
      },
    });

    return NextResponse.json(materia, { status: 200 });
  } catch (error: any) {
    if (error.message === 'No autenticado' || error.message === 'Usuario no encontrado o inactivo') {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Materia no encontrada' },
        { status: 404 }
      );
    }
    console.error('Error al actualizar materia:', error);
    return NextResponse.json(
      { error: 'Error al actualizar materia' },
      { status: 500 }
    );
  }
}

// DELETE - Eliminar materia (requiere autenticación)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    
    const { id } = await params;

    await prisma.materia.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    if (error.message === 'No autenticado' || error.message === 'Usuario no encontrado o inactivo') {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Materia no encontrada' },
        { status: 404 }
      );
    }
    console.error('Error al eliminar materia:', error);
    return NextResponse.json(
      { error: 'Error al eliminar materia' },
      { status: 500 }
    );
  }
}


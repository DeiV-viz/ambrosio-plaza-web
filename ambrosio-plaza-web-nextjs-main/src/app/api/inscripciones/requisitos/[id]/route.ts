import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

// PUT - Actualizar requisito (requiere autenticación)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    
    const { id } = await params;
    const body = await request.json();
    const { categoria, descripcion, orden, activo } = body;

    const updateData: any = {};
    if (categoria) updateData.categoria = categoria;
    if (descripcion) updateData.descripcion = descripcion;
    if (orden !== undefined) updateData.orden = parseInt(orden);
    if (typeof activo === 'boolean') updateData.activo = activo;

    const requisito = await prisma.requisitoInscripcion.update({
      where: { id: parseInt(id) },
      data: updateData,
    });

    return NextResponse.json(requisito, { status: 200 });
  } catch (error: any) {
    if (error.message === 'No autenticado' || error.message === 'Usuario no encontrado o inactivo') {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Requisito no encontrado' },
        { status: 404 }
      );
    }
    console.error('Error al actualizar requisito:', error);
    return NextResponse.json(
      { error: 'Error al actualizar requisito' },
      { status: 500 }
    );
  }
}

// DELETE - Eliminar requisito (requiere autenticación)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    
    const { id } = await params;

    await prisma.requisitoInscripcion.delete({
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
        { error: 'Requisito no encontrado' },
        { status: 404 }
      );
    }
    console.error('Error al eliminar requisito:', error);
    return NextResponse.json(
      { error: 'Error al eliminar requisito' },
      { status: 500 }
    );
  }
}


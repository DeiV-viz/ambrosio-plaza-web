import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

// PUT - Actualizar contacto (requiere autenticación)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    
    const { id } = await params;
    const body = await request.json();
    const { tipo, valor, etiqueta, orden, activo } = body;

    const updateData: any = {};
    if (tipo) updateData.tipo = tipo;
    if (valor) updateData.valor = valor;
    if (etiqueta !== undefined) updateData.etiqueta = etiqueta;
    if (orden !== undefined) updateData.orden = parseInt(orden);
    if (typeof activo === 'boolean') updateData.activo = activo;

    const contacto = await prisma.contacto.update({
      where: { id: parseInt(id) },
      data: updateData,
    });

    return NextResponse.json(contacto, { status: 200 });
  } catch (error: any) {
    if (error.message === 'No autenticado' || error.message === 'Usuario no encontrado o inactivo') {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Contacto no encontrado' },
        { status: 404 }
      );
    }
    console.error('Error al actualizar contacto:', error);
    return NextResponse.json(
      { error: 'Error al actualizar contacto' },
      { status: 500 }
    );
  }
}

// DELETE - Eliminar contacto (requiere autenticación)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    
    const { id } = await params;

    await prisma.contacto.delete({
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
        { error: 'Contacto no encontrado' },
        { status: 404 }
      );
    }
    console.error('Error al eliminar contacto:', error);
    return NextResponse.json(
      { error: 'Error al eliminar contacto' },
      { status: 500 }
    );
  }
}


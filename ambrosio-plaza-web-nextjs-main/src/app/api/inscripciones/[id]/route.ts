import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

// GET - Obtener un período por ID (público)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const periodo = await prisma.periodoInscripcion.findUnique({
      where: { id: parseInt(id) },
    });

    if (!periodo) {
      return NextResponse.json(
        { error: 'Período no encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json(periodo, { status: 200 });
  } catch (error) {
    console.error('Error al obtener período:', error);
    return NextResponse.json(
      { error: 'Error al obtener período' },
      { status: 500 }
    );
  }
}

// PUT - Actualizar período (requiere autenticación)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    
    const { id } = await params;
    const body = await request.json();
    const { periodo, fechaInicio, fechaFin, matricula, descripcion, modalidad, activo } = body;

    const updateData: any = {};
    if (periodo) updateData.periodo = periodo;
    if (fechaInicio) updateData.fechaInicio = new Date(fechaInicio);
    if (fechaFin) updateData.fechaFin = new Date(fechaFin);
    if (matricula) updateData.matricula = matricula;
    if (descripcion) updateData.descripcion = descripcion;
    if (modalidad) updateData.modalidad = modalidad;
    if (typeof activo === 'boolean') updateData.activo = activo;

    const periodoInscripcion = await prisma.periodoInscripcion.update({
      where: { id: parseInt(id) },
      data: updateData,
    });

    return NextResponse.json(periodoInscripcion, { status: 200 });
  } catch (error: any) {
    if (error.message === 'No autenticado' || error.message === 'Usuario no encontrado o inactivo') {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Período no encontrado' },
        { status: 404 }
      );
    }
    console.error('Error al actualizar período:', error);
    return NextResponse.json(
      { error: 'Error al actualizar período' },
      { status: 500 }
    );
  }
}

// DELETE - Eliminar período (requiere autenticación)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    
    const { id } = await params;

    await prisma.periodoInscripcion.delete({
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
        { error: 'Período no encontrado' },
        { status: 404 }
      );
    }
    console.error('Error al eliminar período:', error);
    return NextResponse.json(
      { error: 'Error al eliminar período' },
      { status: 500 }
    );
  }
}


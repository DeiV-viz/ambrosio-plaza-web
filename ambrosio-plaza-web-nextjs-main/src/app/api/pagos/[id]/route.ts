import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

// GET - Obtener un pago por ID (público)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const pago = await prisma.pago.findUnique({
      where: { id: parseInt(id) },
    });

    if (!pago) {
      return NextResponse.json(
        { error: 'Pago no encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json(pago, { status: 200 });
  } catch (error) {
    console.error('Error al obtener pago:', error);
    return NextResponse.json(
      { error: 'Error al obtener pago' },
      { status: 500 }
    );
  }
}

// PUT - Actualizar pago (requiere autenticación)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    
    const { id } = await params;
    const body = await request.json();
    const { periodo, concepto, monto, fechaLimite, observaciones, activo } = body;

    const updateData: any = {};
    if (periodo) updateData.periodo = periodo;
    if (concepto) updateData.concepto = concepto;
    if (monto) updateData.monto = monto;
    if (fechaLimite) updateData.fechaLimite = new Date(fechaLimite);
    if (observaciones !== undefined) updateData.observaciones = observaciones;
    if (typeof activo === 'boolean') updateData.activo = activo;

    const pago = await prisma.pago.update({
      where: { id: parseInt(id) },
      data: updateData,
    });

    return NextResponse.json(pago, { status: 200 });
  } catch (error: any) {
    if (error.message === 'No autenticado' || error.message === 'Usuario no encontrado o inactivo') {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Pago no encontrado' },
        { status: 404 }
      );
    }
    console.error('Error al actualizar pago:', error);
    return NextResponse.json(
      { error: 'Error al actualizar pago' },
      { status: 500 }
    );
  }
}

// DELETE - Eliminar pago (requiere autenticación)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAuth(request);
    
    const { id } = await params;

    await prisma.pago.delete({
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
        { error: 'Pago no encontrado' },
        { status: 404 }
      );
    }
    console.error('Error al eliminar pago:', error);
    return NextResponse.json(
      { error: 'Error al eliminar pago' },
      { status: 500 }
    );
  }
}


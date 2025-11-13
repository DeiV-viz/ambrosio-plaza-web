import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAuth } from '@/lib/auth';

// GET - Obtener todos los pagos (público)
export async function GET(request: NextRequest) {
  try {
    const pagos = await prisma.pago.findMany({
      where: { activo: true },
      orderBy: { fechaLimite: 'asc' },
    });

    return NextResponse.json(pagos, { status: 200 });
  } catch (error) {
    console.error('Error al obtener pagos:', error);
    return NextResponse.json(
      { error: 'Error al obtener pagos' },
      { status: 500 }
    );
  }
}

// POST - Crear nuevo pago (requiere autenticación)
export async function POST(request: NextRequest) {
  try {
    await requireAuth(request);
    
    const body = await request.json();
    const { periodo, concepto, monto, fechaLimite, observaciones } = body;

    if (!periodo || !concepto || !monto || !fechaLimite) {
      return NextResponse.json(
        { error: 'Periodo, concepto, monto y fecha límite son requeridos' },
        { status: 400 }
      );
    }

    const pago = await prisma.pago.create({
      data: {
        periodo,
        concepto,
        monto,
        fechaLimite: new Date(fechaLimite),
        observaciones: observaciones || null,
        activo: true,
      },
    });

    return NextResponse.json(pago, { status: 201 });
  } catch (error: any) {
    if (error.message === 'No autenticado' || error.message === 'Usuario no encontrado o inactivo') {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }
    console.error('Error al crear pago:', error);
    return NextResponse.json(
      { error: 'Error al crear pago' },
      { status: 500 }
    );
  }
}


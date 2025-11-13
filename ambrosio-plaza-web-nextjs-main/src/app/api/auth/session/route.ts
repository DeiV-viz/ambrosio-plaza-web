import { NextRequest, NextResponse } from 'next/server';
import { getSessionFromRequest, requireAuth } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const session = getSessionFromRequest(request);
    
    if (!session) {
      return NextResponse.json({ authenticated: false }, { status: 200 });
    }

    // Verificar que la sesión sigue siendo válida
    try {
      await requireAuth(request);
      return NextResponse.json({ authenticated: true, user: session }, { status: 200 });
    } catch (error) {
      // Si la sesión no es válida, retornar false pero no lanzar error
      return NextResponse.json({ authenticated: false }, { status: 200 });
    }
  } catch (error) {
    // Cualquier otro error, retornar false
    return NextResponse.json({ authenticated: false }, { status: 200 });
  }
}


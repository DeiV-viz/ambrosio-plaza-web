import { NextRequest } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from './prisma';

export interface SessionData {
  adminId: string;
  username: string;
  email?: string | null;
}

// Función para verificar credenciales
export async function verifyCredentials(username: string, password: string): Promise<SessionData | null> {
  const admin = await prisma.admin.findUnique({
    where: { username, activo: true },
  });

  if (!admin) {
    return null;
  }

  const isValid = await bcrypt.compare(password, admin.password);
  if (!isValid) {
    return null;
  }

  return {
    adminId: admin.id,
    username: admin.username,
    email: admin.email,
  };
}

// Función para obtener la sesión desde las cookies
export function getSessionFromRequest(request: NextRequest): SessionData | null {
  const sessionCookie = request.cookies.get('admin_session');
  if (!sessionCookie) {
    return null;
  }

  try {
    return JSON.parse(sessionCookie.value) as SessionData;
  } catch {
    return null;
  }
}

// Función para verificar si el usuario está autenticado
export async function requireAuth(request: NextRequest): Promise<SessionData> {
  const session = getSessionFromRequest(request);
  
  if (!session) {
    throw new Error('No autenticado');
  }

  // Verificar que el admin aún existe y está activo
  const admin = await prisma.admin.findUnique({
    where: { id: session.adminId, activo: true },
  });

  if (!admin) {
    throw new Error('Usuario no encontrado o inactivo');
  }

  return session;
}


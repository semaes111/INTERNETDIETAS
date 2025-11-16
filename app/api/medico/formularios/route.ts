import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { obtenerFormulariosPendientes } from '@/lib/data';

export async function GET() {
  try {
    const { authorized, session } = await requireAuth(['medico', 'nutricionista']);

    if (!authorized || !session) {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }

    const formularios = obtenerFormulariosPendientes();

    return NextResponse.json({ formularios });
  } catch (error) {
    console.error('Error obteniendo formularios:', error);
    return NextResponse.json(
      { error: 'Error en el servidor' },
      { status: 500 }
    );
  }
}

import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { buscarPacientePorId, obtenerDietaPaciente } from '@/lib/data';

export async function GET() {
  try {
    const { authorized, session } = await requireAuth(['paciente']);

    if (!authorized || !session) {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }

    const paciente = buscarPacientePorId(session.userId);

    if (!paciente) {
      return NextResponse.json(
        { error: 'Paciente no encontrado' },
        { status: 404 }
      );
    }

    // Obtener dieta si existe
    let dieta = null;
    if (paciente.dietaActualId) {
      dieta = obtenerDietaPaciente(paciente.dietaActualId);
    }

    return NextResponse.json({ dieta });
  } catch (error) {
    console.error('Error obteniendo dieta:', error);
    return NextResponse.json(
      { error: 'Error en el servidor' },
      { status: 500 }
    );
  }
}

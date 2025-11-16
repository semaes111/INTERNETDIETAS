import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { obtenerPrescripcionesPaciente } from '@/lib/data';

export async function GET() {
  try {
    const { authorized, session } = await requireAuth(['paciente']);

    if (!authorized || !session) {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }

    const prescripciones = obtenerPrescripcionesPaciente(session.userId);

    return NextResponse.json({ prescripciones });
  } catch (error) {
    console.error('Error obteniendo prescripciones:', error);
    return NextResponse.json(
      { error: 'Error en el servidor' },
      { status: 500 }
    );
  }
}

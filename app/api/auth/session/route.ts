import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { buscarPacientePorId, buscarMedicoPorId } from '@/lib/data';

export async function GET() {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json({ user: null });
    }

    // Obtener datos completos del usuario
    let usuario;
    if (session.role === 'paciente') {
      usuario = buscarPacientePorId(session.userId);
    } else {
      usuario = buscarMedicoPorId(session.userId);
    }

    if (!usuario) {
      return NextResponse.json({ user: null });
    }

    // No enviar password
    const { password, ...userSinPassword } = usuario;

    return NextResponse.json({ user: userSinPassword });
  } catch (error) {
    console.error('Error obteniendo sesión:', error);
    return NextResponse.json({ user: null });
  }
}

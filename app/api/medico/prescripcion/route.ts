import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import {
  agregarPrescripcion,
  actualizarFormularioClinico,
  formulariosClinicosData,
} from '@/lib/data';
import { generarId } from '@/lib/utils';
import { Prescripcion } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const { authorized, session } = await requireAuth(['medico', 'nutricionista']);

    if (!authorized || !session) {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }

    const datos = await request.json();

    // Validar campos requeridos
    if (!datos.formularioClinicoId || !datos.pacienteId || !datos.medicamentos || !datos.indicaciones) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos' },
        { status: 400 }
      );
    }

    // Crear prescripción
    const prescripcionId = generarId();
    const fechaEmision = new Date();
    const fechaValidez = new Date();
    fechaValidez.setMonth(fechaValidez.getMonth() + 3); // Válida por 3 meses

    const prescripcion: Prescripcion = {
      id: prescripcionId,
      pacienteId: datos.pacienteId,
      medicoId: session.userId,
      formularioClinicoId: datos.formularioClinicoId,
      fechaEmision: fechaEmision.toISOString(),
      fechaValidez: fechaValidez.toISOString(),
      medicamentos: datos.medicamentos,
      indicaciones: datos.indicaciones,
      duracionTratamiento: datos.duracionTratamiento || '3 meses',
      seguimiento: datos.seguimiento || 'Revisión mensual',
      estado: 'activa',
    };

    agregarPrescripcion(prescripcion);

    // Actualizar formulario clínico
    const formulario = formulariosClinicosData.find(f => f.id === datos.formularioClinicoId);
    if (formulario) {
      formulario.estado = 'aprobado';
      formulario.evaluacionMedica = {
        medicoId: session.userId,
        fecha: new Date().toISOString(),
        aprobado: true,
        comentarios: datos.comentarios || '',
        prescripcionId,
      };
      actualizarFormularioClinico(formulario);
    }

    return NextResponse.json({
      success: true,
      prescripcion,
    });
  } catch (error) {
    console.error('Error creando prescripción:', error);
    return NextResponse.json(
      { error: 'Error en el servidor' },
      { status: 500 }
    );
  }
}

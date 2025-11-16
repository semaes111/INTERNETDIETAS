import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import {
  buscarPacientePorId,
  agregarFormularioClinico,
  obtenerFormularioClinico,
} from '@/lib/data';
import { generarId, calcularIMC, evaluarCandidatoMedicacion, calcularEdad } from '@/lib/utils';
import { FormularioClinico } from '@/lib/types';

// Obtener formulario clínico del paciente
export async function GET() {
  try {
    const { authorized, session } = await requireAuth(['paciente']);

    if (!authorized || !session) {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }

    const formulario = obtenerFormularioClinico(session.userId);

    return NextResponse.json({ formulario });
  } catch (error) {
    console.error('Error obteniendo formulario:', error);
    return NextResponse.json(
      { error: 'Error en el servidor' },
      { status: 500 }
    );
  }
}

// Crear/enviar formulario clínico
export async function POST(request: NextRequest) {
  try {
    const { authorized, session } = await requireAuth(['paciente']);

    if (!authorized || !session) {
      return NextResponse.json(
        { error: 'No autorizado' },
        { status: 401 }
      );
    }

    const datos = await request.json();
    const paciente = buscarPacientePorId(session.userId);

    if (!paciente) {
      return NextResponse.json(
        { error: 'Paciente no encontrado' },
        { status: 404 }
      );
    }

    // Calcular IMC
    const imc = calcularIMC(parseFloat(datos.peso), parseFloat(datos.altura));

    // Crear formulario clínico
    const formulario: FormularioClinico & { edad?: number } = {
      id: generarId(),
      pacienteId: session.userId,
      fechaCreacion: new Date().toISOString(),
      peso: parseFloat(datos.peso),
      altura: parseFloat(datos.altura),
      imc,
      perimetroCintura: parseFloat(datos.perimetroCintura),
      diabetes: datos.diabetes === 'true' || datos.diabetes === true,
      hipertension: datos.hipertension === 'true' || datos.hipertension === true,
      enfermedadCardiaca: datos.enfermedadCardiaca === 'true' || datos.enfermedadCardiaca === true,
      enfermedadRenal: datos.enfermedadRenal === 'true' || datos.enfermedadRenal === true,
      enfermedadHepatica: datos.enfermedadHepatica === 'true' || datos.enfermedadHepatica === true,
      trastornosAlimenticios: datos.trastornosAlimenticios === 'true' || datos.trastornosAlimenticios === true,
      embarazo: datos.embarazo === 'true' || datos.embarazo === true,
      lactancia: datos.lactancia === 'true' || datos.lactancia === true,
      medicacionActual: datos.medicacionActual ? datos.medicacionActual.split(',').map((m: string) => m.trim()).filter((m: string) => m) : [],
      tabaquismo: datos.tabaquismo === 'true' || datos.tabaquismo === true,
      alcohol: datos.alcohol === 'true' || datos.alcohol === true,
      actividadFisica: datos.actividadFisica,
      intentosPrevios: datos.intentosPrevios || '',
      medicacionPreviaAdelgazar: datos.medicacionPreviaAdelgazar === 'true' || datos.medicacionPreviaAdelgazar === true,
      estado: 'pendiente',
      edad: calcularEdad(paciente.fechaNacimiento),
    };

    // Realizar evaluación preliminar automática
    const evaluacionPreliminar = evaluarCandidatoMedicacion(formulario);
    formulario.evaluacionPreliminar = evaluacionPreliminar;

    // Actualizar estado según evaluación
    if (evaluacionPreliminar.apto) {
      formulario.estado = 'pendiente'; // Pendiente de revisión médica
    } else {
      formulario.estado = 'rechazado';
    }

    // Guardar formulario
    agregarFormularioClinico(formulario);

    return NextResponse.json({
      success: true,
      formulario,
      evaluacionPreliminar,
    });
  } catch (error) {
    console.error('Error creando formulario:', error);
    return NextResponse.json(
      { error: 'Error en el servidor' },
      { status: 500 }
    );
  }
}

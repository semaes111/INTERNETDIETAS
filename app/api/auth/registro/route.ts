import { NextRequest, NextResponse } from 'next/server';
import { buscarUsuarioPorEmail, agregarPaciente } from '@/lib/data';
import { hashPassword, validarEmail, validarPassword, generarId, calcularIMC } from '@/lib/utils';
import { createSession } from '@/lib/auth';
import { Paciente } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const datos = await request.json();

    // Validar campos requeridos
    const camposRequeridos = ['email', 'password', 'nombre', 'apellidos', 'fechaNacimiento', 'telefono', 'peso', 'altura', 'sexo'];
    for (const campo of camposRequeridos) {
      if (!datos[campo]) {
        return NextResponse.json(
          { error: `El campo ${campo} es requerido` },
          { status: 400 }
        );
      }
    }

    // Validar email
    if (!validarEmail(datos.email)) {
      return NextResponse.json(
        { error: 'Email inválido' },
        { status: 400 }
      );
    }

    // Validar password
    if (!validarPassword(datos.password)) {
      return NextResponse.json(
        { error: 'La contraseña debe tener al menos 8 caracteres, incluyendo letras y números' },
        { status: 400 }
      );
    }

    // Verificar si el email ya existe
    const usuarioExistente = buscarUsuarioPorEmail(datos.email);
    if (usuarioExistente) {
      return NextResponse.json(
        { error: 'Este email ya está registrado' },
        { status: 409 }
      );
    }

    // Hashear password
    const passwordHash = await hashPassword(datos.password);

    // Crear nuevo paciente
    const nuevoPaciente: Paciente = {
      id: generarId(),
      email: datos.email,
      password: passwordHash,
      role: 'paciente',
      nombre: datos.nombre,
      apellidos: datos.apellidos,
      fechaNacimiento: datos.fechaNacimiento,
      telefono: datos.telefono,
      direccion: datos.direccion || '',
      peso: parseFloat(datos.peso),
      altura: parseFloat(datos.altura),
      sexo: datos.sexo,
      objetivoPeso: datos.objetivoPeso ? parseFloat(datos.objetivoPeso) : parseFloat(datos.peso),
      alergias: datos.alergias || [],
      patologias: datos.patologias || [],
      createdAt: new Date().toISOString(),
    };

    // Agregar a la base de datos
    agregarPaciente(nuevoPaciente);

    // Crear sesión
    await createSession({
      userId: nuevoPaciente.id,
      email: nuevoPaciente.email,
      role: nuevoPaciente.role,
    });

    return NextResponse.json({
      success: true,
      user: {
        id: nuevoPaciente.id,
        email: nuevoPaciente.email,
        nombre: nuevoPaciente.nombre,
        apellidos: nuevoPaciente.apellidos,
        role: nuevoPaciente.role,
      },
    });
  } catch (error) {
    console.error('Error en registro:', error);
    return NextResponse.json(
      { error: 'Error en el servidor' },
      { status: 500 }
    );
  }
}

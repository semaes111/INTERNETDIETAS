import { Paciente, Medico, Dieta, FormularioClinico, Prescripcion, Consulta, Usuario } from './types';

// Simulación de base de datos (en producción usar base de datos real)

// Usuarios (pacientes)
export const pacientes: Paciente[] = [
  {
    id: 'pac-1',
    email: 'paciente@demo.com',
    password: '$2a$10$rWImgDGXAwLVaKwDN7aLh.8I38y1wDWViCSr08MzsanD.R3wgrZGi', // "password123"
    role: 'paciente',
    nombre: 'María',
    apellidos: 'García López',
    fechaNacimiento: '1985-06-15',
    telefono: '+34 612 345 678',
    direccion: 'Calle Mayor 123, Madrid',
    peso: 85,
    altura: 165,
    sexo: 'femenino',
    objetivoPeso: 70,
    alergias: ['frutos secos'],
    patologias: ['hipertensión leve'],
    dietaActualId: 'dieta-1',
    createdAt: new Date().toISOString(),
  },
];

// Médicos y nutricionistas
export const medicos: Medico[] = [
  {
    id: 'med-1',
    email: 'medico@demo.com',
    password: '$2a$10$rWImgDGXAwLVaKwDN7aLh.8I38y1wDWViCSr08MzsanD.R3wgrZGi', // "password123"
    role: 'medico',
    nombre: 'Dr. Juan',
    apellidos: 'Martínez Pérez',
    fechaNacimiento: '1975-03-20',
    telefono: '+34 623 456 789',
    direccion: 'Consulta Online',
    especialidad: 'Endocrinología y Nutrición',
    numeroColegiado: '28/28/12345',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'nut-1',
    email: 'nutricionista@demo.com',
    password: '$2a$10$rWImgDGXAwLVaKwDN7aLh.8I38y1wDWViCSr08MzsanD.R3wgrZGi', // "password123"
    role: 'nutricionista',
    nombre: 'Ana',
    apellidos: 'Rodríguez Sánchez',
    fechaNacimiento: '1982-09-10',
    telefono: '+34 634 567 890',
    direccion: 'Consulta Online',
    especialidad: 'Nutrición Clínica',
    numeroColegiado: 'MAD00123',
    createdAt: new Date().toISOString(),
  },
];

// Dietas
export const dietas: Dieta[] = [
  {
    id: 'dieta-1',
    pacienteId: 'pac-1',
    nutricionistaId: 'nut-1',
    fechaCreacion: '2025-01-10',
    fechaInicio: '2025-01-15',
    caloriasObjetivo: 1500,
    macronutrientes: {
      proteinas: 100,
      carbohidratos: 150,
      grasas: 50,
    },
    planSemanal: [
      {
        diaSemana: 'lunes',
        comidas: [
          {
            tipo: 'desayuno',
            hora: '08:00',
            calorias: 350,
            alimentos: [
              { nombre: 'Yogur griego natural', cantidad: '200g', calorias: 130, proteinas: 20, carbohidratos: 10, grasas: 4 },
              { nombre: 'Avena integral', cantidad: '40g', calorias: 150, proteinas: 5, carbohidratos: 27, grasas: 3 },
              { nombre: 'Fresas', cantidad: '100g', calorias: 32, proteinas: 1, carbohidratos: 8, grasas: 0 },
              { nombre: 'Nueces', cantidad: '10g', calorias: 65, proteinas: 2, carbohidratos: 1, grasas: 6 },
            ],
          },
          {
            tipo: 'media_mañana',
            hora: '11:00',
            calorias: 100,
            alimentos: [
              { nombre: 'Manzana', cantidad: '1 unidad', calorias: 95, proteinas: 0, carbohidratos: 25, grasas: 0 },
            ],
          },
          {
            tipo: 'comida',
            hora: '14:00',
            calorias: 500,
            alimentos: [
              { nombre: 'Pechuga de pollo a la plancha', cantidad: '150g', calorias: 165, proteinas: 31, carbohidratos: 0, grasas: 4 },
              { nombre: 'Arroz integral', cantidad: '60g en seco', calorias: 210, proteinas: 5, carbohidratos: 45, grasas: 2 },
              { nombre: 'Ensalada mixta', cantidad: '200g', calorias: 50, proteinas: 2, carbohidratos: 10, grasas: 0 },
              { nombre: 'Aceite de oliva', cantidad: '10ml', calorias: 90, proteinas: 0, carbohidratos: 0, grasas: 10 },
            ],
          },
          {
            tipo: 'merienda',
            hora: '17:00',
            calorias: 150,
            alimentos: [
              { nombre: 'Queso fresco batido 0%', cantidad: '125g', calorias: 80, proteinas: 13, carbohidratos: 6, grasas: 0 },
              { nombre: 'Kiwi', cantidad: '1 unidad', calorias: 61, proteinas: 1, carbohidratos: 15, grasas: 0 },
            ],
          },
          {
            tipo: 'cena',
            hora: '21:00',
            calorias: 400,
            alimentos: [
              { nombre: 'Merluza al horno', cantidad: '180g', calorias: 140, proteinas: 30, carbohidratos: 0, grasas: 2 },
              { nombre: 'Patata cocida', cantidad: '150g', calorias: 130, proteinas: 3, carbohidratos: 30, grasas: 0 },
              { nombre: 'Verduras asadas', cantidad: '200g', calorias: 80, proteinas: 3, carbohidratos: 15, grasas: 1 },
              { nombre: 'Aceite de oliva', cantidad: '5ml', calorias: 45, proteinas: 0, carbohidratos: 0, grasas: 5 },
            ],
          },
        ],
      },
      // Puedes agregar más días de la semana siguiendo el mismo patrón
    ],
    restricciones: ['Sin frutos secos', 'Bajo en sodio'],
    observaciones: 'Dieta hipocalórica equilibrada. Beber mínimo 2 litros de agua al día. Realizar 30 minutos de ejercicio moderado diario.',
    estado: 'activa',
  },
];

// Formularios clínicos
export const formulariosClinicosData: FormularioClinico[] = [];

// Prescripciones
export const prescripcionesData: Prescripcion[] = [];

// Consultas
export const consultasData: Consulta[] = [];

// Funciones para gestionar los datos

// Obtener todos los usuarios (pacientes + médicos)
export function getTodosUsuarios(): Usuario[] {
  return [...pacientes, ...medicos];
}

// Buscar usuario por email
export function buscarUsuarioPorEmail(email: string): Usuario | undefined {
  return getTodosUsuarios().find(u => u.email === email);
}

// Buscar paciente por ID
export function buscarPacientePorId(id: string): Paciente | undefined {
  return pacientes.find(p => p.id === id);
}

// Buscar médico por ID
export function buscarMedicoPorId(id: string): Medico | undefined {
  return medicos.find(m => m.id === id);
}

// Obtener dieta del paciente
export function obtenerDietaPaciente(dietaId: string): Dieta | undefined {
  return dietas.find(d => d.id === dietaId);
}

// Obtener formulario clínico del paciente
export function obtenerFormularioClinico(pacienteId: string): FormularioClinico | undefined {
  return formulariosClinicosData.find(f => f.pacienteId === pacienteId && f.estado !== 'rechazado');
}

// Agregar paciente
export function agregarPaciente(paciente: Paciente): void {
  pacientes.push(paciente);
}

// Agregar formulario clínico
export function agregarFormularioClinico(formulario: FormularioClinico): void {
  formulariosClinicosData.push(formulario);
}

// Actualizar formulario clínico
export function actualizarFormularioClinico(formulario: FormularioClinico): void {
  const index = formulariosClinicosData.findIndex(f => f.id === formulario.id);
  if (index !== -1) {
    formulariosClinicosData[index] = formulario;
  }
}

// Agregar prescripción
export function agregarPrescripcion(prescripcion: Prescripcion): void {
  prescripcionesData.push(prescripcion);
}

// Obtener prescripciones del paciente
export function obtenerPrescripcionesPaciente(pacienteId: string): Prescripcion[] {
  return prescripcionesData.filter(p => p.pacienteId === pacienteId);
}

// Obtener formularios pendientes para médico
export function obtenerFormulariosPendientes(): FormularioClinico[] {
  return formulariosClinicosData.filter(f =>
    f.estado === 'pendiente' || f.estado === 'evaluando'
  );
}

// Agregar consulta
export function agregarConsulta(consulta: Consulta): void {
  consultasData.push(consulta);
}

// Obtener consultas del paciente
export function obtenerConsultasPaciente(pacienteId: string): Consulta[] {
  return consultasData.filter(c => c.pacienteId === pacienteId);
}

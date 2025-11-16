// Tipos de usuario
export type UserRole = 'paciente' | 'medico' | 'nutricionista';

// Modelo de Usuario/Paciente
export interface Usuario {
  id: string;
  email: string;
  password: string; // En producción usar hash
  role: UserRole;
  nombre: string;
  apellidos: string;
  fechaNacimiento: string;
  telefono: string;
  direccion: string;
  createdAt: string;
}

// Modelo de Paciente (extensión de Usuario)
export interface Paciente extends Usuario {
  role: 'paciente';
  peso: number;
  altura: number;
  sexo: 'masculino' | 'femenino' | 'otro';
  objetivoPeso: number;
  alergias: string[];
  patologias: string[];
  dietaActualId?: string;
  formularioClinicoId?: string;
}

// Modelo de Médico/Nutricionista
export interface Medico extends Usuario {
  role: 'medico' | 'nutricionista';
  especialidad: string;
  numeroColegiado: string;
}

// Formulario Clínico para evaluación de medicación
export interface FormularioClinico {
  id: string;
  pacienteId: string;
  fechaCreacion: string;

  // Datos antropométricos
  peso: number;
  altura: number;
  imc: number;
  perimetroCintura: number;

  // Antecedentes médicos
  diabetes: boolean;
  hipertension: boolean;
  enfermedadCardiaca: boolean;
  enfermedadRenal: boolean;
  enfermedadHepatica: boolean;
  trastornosAlimenticios: boolean;
  embarazo: boolean;
  lactancia: boolean;

  // Medicación actual
  medicacionActual: string[];

  // Hábitos
  tabaquismo: boolean;
  alcohol: boolean;
  actividadFisica: 'sedentario' | 'ligera' | 'moderada' | 'intensa';

  // Intentos previos de pérdida de peso
  intentosPrevios: string;
  medicacionPreviaAdelgazar: boolean;

  // Edad del paciente (calculada)
  edad?: number;

  // Estado de evaluación
  estado: 'pendiente' | 'evaluando' | 'aprobado' | 'rechazado';
  evaluacionPreliminar?: EvaluacionPreliminar;
  evaluacionMedica?: EvaluacionMedica;
}

// Evaluación preliminar automática
export interface EvaluacionPreliminar {
  apto: boolean;
  motivos: string[];
  alertas: string[];
  requiereRevisionMedica: boolean;
}

// Evaluación médica
export interface EvaluacionMedica {
  medicoId: string;
  fecha: string;
  aprobado: boolean;
  comentarios: string;
  prescripcionId?: string;
}

// Modelo de Prescripción Médica
export interface Prescripcion {
  id: string;
  pacienteId: string;
  medicoId: string;
  formularioClinicoId: string;
  fechaEmision: string;
  fechaValidez: string;

  // Medicación prescrita
  medicamentos: Medicamento[];

  // Indicaciones
  indicaciones: string;
  duracionTratamiento: string;
  seguimiento: string;

  estado: 'activa' | 'finalizada' | 'cancelada';
}

export interface Medicamento {
  nombre: string;
  dosis: string;
  frecuencia: string;
  duracion: string;
  instrucciones: string;
}

// Modelo de Dieta
export interface Dieta {
  id: string;
  pacienteId: string;
  nutricionistaId: string;
  fechaCreacion: string;
  fechaInicio: string;
  fechaFin?: string;

  // Información nutricional
  caloriasObjetivo: number;
  macronutrientes: {
    proteinas: number; // gramos
    carbohidratos: number;
    grasas: number;
  };

  // Plan semanal
  planSemanal: PlanDiario[];

  // Observaciones
  restricciones: string[];
  observaciones: string;

  estado: 'activa' | 'finalizada';
}

// Plan diario de comidas
export interface PlanDiario {
  diaSemana: 'lunes' | 'martes' | 'miércoles' | 'jueves' | 'viernes' | 'sábado' | 'domingo';
  comidas: Comida[];
}

export interface Comida {
  tipo: 'desayuno' | 'media_mañana' | 'comida' | 'merienda' | 'cena';
  hora: string;
  alimentos: Alimento[];
  calorias: number;
}

export interface Alimento {
  nombre: string;
  cantidad: string;
  calorias: number;
  proteinas: number;
  carbohidratos: number;
  grasas: number;
}

// Modelo de Consulta
export interface Consulta {
  id: string;
  pacienteId: string;
  medicoId?: string;
  tipo: 'dieta' | 'prescripcion' | 'seguimiento';
  estado: 'pendiente' | 'en_proceso' | 'completada' | 'cancelada';
  fechaSolicitud: string;
  fechaAtencion?: string;
  notas: string;
}

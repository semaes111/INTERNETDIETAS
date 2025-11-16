import bcrypt from 'bcryptjs';
import { FormularioClinico, EvaluacionPreliminar } from './types';

// Función para hashear password
export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, 10);
}

// Función para verificar password
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}

// Calcular IMC
export function calcularIMC(peso: number, altura: number): number {
  const alturaMetros = altura / 100;
  return parseFloat((peso / (alturaMetros * alturaMetros)).toFixed(2));
}

// Evaluar si el paciente es candidato para medicación (evaluación preliminar automática)
export function evaluarCandidatoMedicacion(formulario: FormularioClinico): EvaluacionPreliminar {
  const motivos: string[] = [];
  const alertas: string[] = [];
  let apto = true;
  let requiereRevisionMedica = false;

  // Criterios de exclusión absolutos
  if (formulario.embarazo) {
    apto = false;
    motivos.push('Embarazo: contraindicación absoluta para medicación para adelgazar');
  }

  if (formulario.lactancia) {
    apto = false;
    motivos.push('Lactancia: contraindicación absoluta para medicación para adelgazar');
  }

  if (formulario.trastornosAlimenticios) {
    apto = false;
    motivos.push('Historial de trastornos alimenticios: requiere abordaje especializado');
  }

  if (formulario.enfermedadRenal) {
    apto = false;
    motivos.push('Enfermedad renal: contraindicación para la mayoría de medicamentos para adelgazar');
  }

  if (formulario.enfermedadHepatica) {
    apto = false;
    motivos.push('Enfermedad hepática: contraindicación para medicación para adelgazar');
  }

  // Criterios de IMC
  if (formulario.imc < 27) {
    apto = false;
    motivos.push(`IMC ${formulario.imc} inferior al mínimo requerido (27) para prescripción de medicación`);
  } else if (formulario.imc >= 27 && formulario.imc < 30) {
    // IMC entre 27-30 solo si hay comorbilidades
    if (!formulario.diabetes && !formulario.hipertension) {
      apto = false;
      motivos.push('IMC entre 27-30 requiere presencia de comorbilidades (diabetes, hipertensión)');
    } else {
      requiereRevisionMedica = true;
      alertas.push('IMC en rango límite (27-30) con comorbilidades - requiere evaluación médica detallada');
    }
  }

  // Alertas que requieren revisión médica pero no son excluyentes
  if (formulario.diabetes) {
    requiereRevisionMedica = true;
    alertas.push('Diabetes: requiere ajuste de medicación y seguimiento estrecho');
  }

  if (formulario.hipertension) {
    requiereRevisionMedica = true;
    alertas.push('Hipertensión: monitorización de presión arterial durante tratamiento');
  }

  if (formulario.enfermedadCardiaca) {
    requiereRevisionMedica = true;
    alertas.push('Enfermedad cardíaca: evaluación cardiovascular necesaria antes de iniciar tratamiento');
  }

  if (formulario.medicacionActual.length > 0) {
    requiereRevisionMedica = true;
    alertas.push('Medicación actual: verificar interacciones farmacológicas');
  }

  if (formulario.edad && formulario.edad > 65) {
    requiereRevisionMedica = true;
    alertas.push('Edad superior a 65 años: requiere evaluación especial');
  }

  if (formulario.edad && formulario.edad < 18) {
    apto = false;
    motivos.push('Edad inferior a 18 años: no indicado para este tipo de medicación');
  }

  // Si pasó todos los criterios
  if (apto && motivos.length === 0) {
    motivos.push('Cumple criterios preliminares para evaluación médica de prescripción');
  }

  return {
    apto,
    motivos,
    alertas,
    requiereRevisionMedica: requiereRevisionMedica || apto,
  };
}

// Generar ID único
export function generarId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Formatear fecha
export function formatearFecha(fecha: string): string {
  return new Date(fecha).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// Calcular edad desde fecha de nacimiento
export function calcularEdad(fechaNacimiento: string): number {
  const hoy = new Date();
  const nacimiento = new Date(fechaNacimiento);
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const mes = hoy.getMonth() - nacimiento.getMonth();

  if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad--;
  }

  return edad;
}

// Validar email
export function validarEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Validar password (mínimo 8 caracteres, al menos una letra y un número)
export function validarPassword(password: string): boolean {
  return password.length >= 8 && /[a-zA-Z]/.test(password) && /[0-9]/.test(password);
}

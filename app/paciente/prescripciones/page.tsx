'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import NavBar from '@/components/NavBar';
import { Paciente, Prescripcion } from '@/lib/types';
import { buscarMedicoPorId } from '@/lib/data';

export default function PrescripcionesPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [paciente, setPaciente] = useState<Paciente | null>(null);
  const [prescripciones, setPrescripciones] = useState<Prescripcion[]>([]);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const sessionRes = await fetch('/api/auth/session');
      const sessionData = await sessionRes.json();

      if (!sessionData.user || sessionData.user.role !== 'paciente') {
        router.push('/login');
        return;
      }

      setPaciente(sessionData.user);

      // Obtener prescripciones
      const prescripcionesRes = await fetch('/api/paciente/prescripciones');
      const prescripcionesData = await prescripcionesRes.json();
      setPrescripciones(prescripcionesData.prescripciones || []);

      setLoading(false);
    } catch (error) {
      console.error('Error cargando datos:', error);
      router.push('/login');
    }
  };

  const formatearFecha = (fecha: string) => {
    return new Date(fecha).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const estaVigente = (prescripcion: Prescripcion) => {
    return new Date(prescripcion.fechaValidez) > new Date() && prescripcion.estado === 'activa';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Cargando...</div>
      </div>
    );
  }

  if (!paciente) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar userName={`${paciente.nombre} ${paciente.apellidos}`} userRole="Paciente" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Mis Prescripciones Médicas
          </h1>
          <p className="text-gray-600">Historial de prescripciones y tratamientos</p>
        </div>

        {prescripciones.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-5xl mb-4">📋</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              No tienes prescripciones aún
            </h3>
            <p className="text-gray-600 mb-6">
              Completa el formulario clínico para que un médico pueda evaluarte
            </p>
            <button
              onClick={() => router.push('/paciente/formulario-clinico')}
              className="btn-primary"
            >
              Ir al Formulario Clínico
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {prescripciones.map((prescripcion) => {
              const medico = buscarMedicoPorId(prescripcion.medicoId);
              const vigente = estaVigente(prescripcion);

              return (
                <div
                  key={prescripcion.id}
                  className={`card border-2 ${
                    vigente ? 'border-green-300' : 'border-gray-200'
                  }`}
                >
                  {/* Header */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-800 mb-1">
                        Prescripción Médica
                      </h2>
                      {medico && (
                        <p className="text-gray-600">
                          Prescrita por: {medico.nombre} {medico.apellidos}
                        </p>
                      )}
                      <p className="text-sm text-gray-500">
                        {medico?.especialidad} - Colegiado Nº {medico?.numeroColegiado}
                      </p>
                    </div>
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-medium ${
                        vigente
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {vigente ? '✓ VIGENTE' : 'FINALIZADA'}
                    </span>
                  </div>

                  {/* Fechas */}
                  <div className="grid md:grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-600">Fecha de Emisión</p>
                      <p className="font-semibold">{formatearFecha(prescripcion.fechaEmision)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Válida Hasta</p>
                      <p className="font-semibold">{formatearFecha(prescripcion.fechaValidez)}</p>
                    </div>
                  </div>

                  {/* Medicamentos */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">
                      Medicamentos Prescritos
                    </h3>
                    <div className="space-y-4">
                      {prescripcion.medicamentos.map((medicamento, idx) => (
                        <div key={idx} className="border border-gray-200 rounded-lg p-4">
                          <h4 className="font-semibold text-gray-800 mb-2">
                            {medicamento.nombre}
                          </h4>
                          <div className="grid md:grid-cols-3 gap-3 text-sm">
                            <div>
                              <span className="text-gray-600">Dosis:</span>
                              <p className="font-medium">{medicamento.dosis}</p>
                            </div>
                            <div>
                              <span className="text-gray-600">Frecuencia:</span>
                              <p className="font-medium">{medicamento.frecuencia}</p>
                            </div>
                            <div>
                              <span className="text-gray-600">Duración:</span>
                              <p className="font-medium">{medicamento.duracion}</p>
                            </div>
                          </div>
                          {medicamento.instrucciones && (
                            <div className="mt-3 p-3 bg-blue-50 rounded">
                              <p className="text-sm text-blue-800">
                                <strong>Instrucciones:</strong> {medicamento.instrucciones}
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Indicaciones */}
                  <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <h3 className="font-semibold text-yellow-900 mb-2">
                      Indicaciones y Recomendaciones
                    </h3>
                    <p className="text-yellow-800 whitespace-pre-line">
                      {prescripcion.indicaciones}
                    </p>
                  </div>

                  {/* Información adicional */}
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="p-3 bg-gray-50 rounded">
                      <p className="text-gray-600 mb-1">Duración del Tratamiento</p>
                      <p className="font-semibold">{prescripcion.duracionTratamiento}</p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded">
                      <p className="text-gray-600 mb-1">Seguimiento</p>
                      <p className="font-semibold">{prescripcion.seguimiento}</p>
                    </div>
                  </div>

                  {/* Advertencias */}
                  <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-800">
                      <strong>⚠️ Importante:</strong> Esta prescripción debe ser dispensada por un
                      farmacéutico autorizado. No modifiques las dosis sin consultar con tu médico.
                      Ante cualquier efecto secundario, contacta inmediatamente con tu médico.
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-8 text-center">
          <button
            onClick={() => router.push('/paciente/dashboard')}
            className="text-primary hover:underline font-medium"
          >
            ← Volver al Dashboard
          </button>
        </div>
      </main>
    </div>
  );
}

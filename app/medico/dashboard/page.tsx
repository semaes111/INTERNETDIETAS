'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import NavBar from '@/components/NavBar';
import { Medico, FormularioClinico } from '@/lib/types';
import { buscarPacientePorId } from '@/lib/data';

export default function MedicoDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [medico, setMedico] = useState<Medico | null>(null);
  const [formularios, setFormularios] = useState<FormularioClinico[]>([]);
  const [formularioSeleccionado, setFormularioSeleccionado] = useState<FormularioClinico | null>(null);
  const [mostrarPrescripcion, setMostrarPrescripcion] = useState(false);

  const [prescripcionData, setPrescripcionData] = useState({
    medicamentos: [{ nombre: '', dosis: '', frecuencia: '', duracion: '', instrucciones: '' }],
    indicaciones: '',
    duracionTratamiento: '3 meses',
    seguimiento: 'Revisión mensual',
    comentarios: '',
  });

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const sessionRes = await fetch('/api/auth/session');
      const sessionData = await sessionRes.json();

      if (!sessionData.user || (sessionData.user.role !== 'medico' && sessionData.user.role !== 'nutricionista')) {
        router.push('/medico/login');
        return;
      }

      setMedico(sessionData.user);

      // Obtener formularios pendientes
      const formulariosRes = await fetch('/api/medico/formularios');
      const formulariosData = await formulariosRes.json();
      setFormularios(formulariosData.formularios || []);

      setLoading(false);
    } catch (error) {
      console.error('Error cargando datos:', error);
      router.push('/medico/login');
    }
  };

  const agregarMedicamento = () => {
    setPrescripcionData({
      ...prescripcionData,
      medicamentos: [
        ...prescripcionData.medicamentos,
        { nombre: '', dosis: '', frecuencia: '', duracion: '', instrucciones: '' }
      ]
    });
  };

  const actualizarMedicamento = (index: number, campo: string, valor: string) => {
    const nuevosMedicamentos = [...prescripcionData.medicamentos];
    nuevosMedicamentos[index] = { ...nuevosMedicamentos[index], [campo]: valor };
    setPrescripcionData({ ...prescripcionData, medicamentos: nuevosMedicamentos });
  };

  const eliminarMedicamento = (index: number) => {
    const nuevosMedicamentos = prescripcionData.medicamentos.filter((_, i) => i !== index);
    setPrescripcionData({ ...prescripcionData, medicamentos: nuevosMedicamentos });
  };

  const enviarPrescripcion = async () => {
    if (!formularioSeleccionado) return;

    try {
      const response = await fetch('/api/medico/prescripcion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formularioClinicoId: formularioSeleccionado.id,
          pacienteId: formularioSeleccionado.pacienteId,
          ...prescripcionData,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || 'Error al crear prescripción');
        return;
      }

      alert('Prescripción enviada exitosamente');
      setMostrarPrescripcion(false);
      setFormularioSeleccionado(null);
      cargarDatos();
    } catch (error) {
      console.error('Error enviando prescripción:', error);
      alert('Error de conexión');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Cargando...</div>
      </div>
    );
  }

  if (!medico) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar userName={`${medico.nombre} ${medico.apellidos}`} userRole={medico.role} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Panel Profesional
          </h1>
          <p className="text-gray-600">
            {medico.especialidad} - Colegiado Nº {medico.numeroColegiado}
          </p>
        </div>

        {/* Formularios pendientes */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Formularios Pendientes de Evaluación ({formularios.length})
          </h2>

          {formularios.length === 0 ? (
            <p className="text-gray-600 text-center py-8">
              No hay formularios pendientes de evaluación
            </p>
          ) : (
            <div className="space-y-4">
              {formularios.map((formulario) => {
                const paciente = buscarPacientePorId(formulario.pacienteId);
                if (!paciente) return null;

                return (
                  <div key={formulario.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800">
                          {paciente.nombre} {paciente.apellidos}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Edad: {new Date().getFullYear() - new Date(paciente.fechaNacimiento).getFullYear()} años |
                          Sexo: {paciente.sexo} |
                          IMC: {formulario.imc}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        formulario.estado === 'pendiente'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {formulario.estado.toUpperCase()}
                      </span>
                    </div>

                    {/* Datos del formulario */}
                    <div className="grid md:grid-cols-2 gap-4 mb-4 text-sm">
                      <div>
                        <p className="font-medium text-gray-700">Datos Antropométricos:</p>
                        <p>Peso: {formulario.peso} kg | Altura: {formulario.altura} cm</p>
                        <p>Perímetro cintura: {formulario.perimetroCintura} cm</p>
                      </div>
                      <div>
                        <p className="font-medium text-gray-700">Antecedentes:</p>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {formulario.diabetes && <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">Diabetes</span>}
                          {formulario.hipertension && <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs">Hipertensión</span>}
                          {formulario.enfermedadCardiaca && <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">E. Cardíaca</span>}
                        </div>
                      </div>
                    </div>

                    {/* Evaluación preliminar */}
                    {formulario.evaluacionPreliminar && (
                      <div className={`p-3 rounded mb-4 text-sm ${
                        formulario.evaluacionPreliminar.apto
                          ? 'bg-green-50 border border-green-200'
                          : 'bg-red-50 border border-red-200'
                      }`}>
                        <p className="font-semibold mb-2">
                          {formulario.evaluacionPreliminar.apto ? '✅ Apto preliminarmente' : '❌ No apto preliminarmente'}
                        </p>
                        {formulario.evaluacionPreliminar.alertas.length > 0 && (
                          <div className="mt-2">
                            <p className="font-medium">Alertas:</p>
                            {formulario.evaluacionPreliminar.alertas.map((alerta, idx) => (
                              <p key={idx} className="text-xs">• {alerta}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {formulario.medicacionActual.length > 0 && (
                      <div className="mb-4 text-sm">
                        <p className="font-medium text-gray-700">Medicación Actual:</p>
                        <p className="text-gray-600">{formulario.medicacionActual.join(', ')}</p>
                      </div>
                    )}

                    <button
                      onClick={() => {
                        setFormularioSeleccionado(formulario);
                        setMostrarPrescripcion(true);
                      }}
                      className="btn-primary"
                    >
                      Evaluar y Prescribir
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Modal de prescripción */}
        {mostrarPrescripcion && formularioSeleccionado && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white rounded-lg max-w-4xl w-full my-8">
              <div className="p-6 max-h-[90vh] overflow-y-auto">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  Crear Prescripción Médica
                </h2>

                {/* Medicamentos */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Medicamentos</h3>
                  {prescripcionData.medicamentos.map((med, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 mb-3">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-medium">Medicamento {index + 1}</h4>
                        {prescripcionData.medicamentos.length > 1 && (
                          <button
                            onClick={() => eliminarMedicamento(index)}
                            className="text-red-600 hover:text-red-800 text-sm"
                          >
                            Eliminar
                          </button>
                        )}
                      </div>
                      <div className="grid md:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Nombre del medicamento"
                          className="input-field"
                          value={med.nombre}
                          onChange={(e) => actualizarMedicamento(index, 'nombre', e.target.value)}
                        />
                        <input
                          type="text"
                          placeholder="Dosis (ej: 850mg)"
                          className="input-field"
                          value={med.dosis}
                          onChange={(e) => actualizarMedicamento(index, 'dosis', e.target.value)}
                        />
                        <input
                          type="text"
                          placeholder="Frecuencia (ej: 2 veces al día)"
                          className="input-field"
                          value={med.frecuencia}
                          onChange={(e) => actualizarMedicamento(index, 'frecuencia', e.target.value)}
                        />
                        <input
                          type="text"
                          placeholder="Duración"
                          className="input-field"
                          value={med.duracion}
                          onChange={(e) => actualizarMedicamento(index, 'duracion', e.target.value)}
                        />
                        <textarea
                          placeholder="Instrucciones especiales"
                          className="input-field md:col-span-2"
                          rows={2}
                          value={med.instrucciones}
                          onChange={(e) => actualizarMedicamento(index, 'instrucciones', e.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={agregarMedicamento}
                    className="text-primary hover:underline text-sm font-medium"
                  >
                    + Agregar otro medicamento
                  </button>
                </div>

                {/* Indicaciones */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Indicaciones y Recomendaciones
                  </label>
                  <textarea
                    className="input-field"
                    rows={4}
                    value={prescripcionData.indicaciones}
                    onChange={(e) => setPrescripcionData({ ...prescripcionData, indicaciones: e.target.value })}
                    placeholder="Indicaciones generales, precauciones, efectos secundarios a vigilar..."
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Duración del Tratamiento
                    </label>
                    <input
                      type="text"
                      className="input-field"
                      value={prescripcionData.duracionTratamiento}
                      onChange={(e) => setPrescripcionData({ ...prescripcionData, duracionTratamiento: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Seguimiento
                    </label>
                    <input
                      type="text"
                      className="input-field"
                      value={prescripcionData.seguimiento}
                      onChange={(e) => setPrescripcionData({ ...prescripcionData, seguimiento: e.target.value })}
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Comentarios Internos (opcional)
                  </label>
                  <textarea
                    className="input-field"
                    rows={3}
                    value={prescripcionData.comentarios}
                    onChange={(e) => setPrescripcionData({ ...prescripcionData, comentarios: e.target.value })}
                    placeholder="Notas adicionales sobre el caso..."
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={enviarPrescripcion}
                    className="btn-primary flex-1"
                  >
                    Enviar Prescripción
                  </button>
                  <button
                    onClick={() => {
                      setMostrarPrescripcion(false);
                      setFormularioSeleccionado(null);
                    }}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition-colors font-medium flex-1"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

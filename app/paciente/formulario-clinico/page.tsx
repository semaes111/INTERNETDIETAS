'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import NavBar from '@/components/NavBar';
import { Paciente, FormularioClinico } from '@/lib/types';

export default function FormularioClinicoPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [paciente, setPaciente] = useState<Paciente | null>(null);
  const [formularioExistente, setFormularioExistente] = useState<FormularioClinico | null>(null);
  const [mostrarResultado, setMostrarResultado] = useState(false);
  const [resultado, setResultado] = useState<any>(null);

  const [formData, setFormData] = useState({
    peso: '',
    altura: '',
    perimetroCintura: '',
    diabetes: false,
    hipertension: false,
    enfermedadCardiaca: false,
    enfermedadRenal: false,
    enfermedadHepatica: false,
    trastornosAlimenticios: false,
    embarazo: false,
    lactancia: false,
    medicacionActual: '',
    tabaquismo: false,
    alcohol: false,
    actividadFisica: 'sedentario',
    intentosPrevios: '',
    medicacionPreviaAdelgazar: false,
  });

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

      // Prellenar algunos datos del paciente
      setFormData(prev => ({
        ...prev,
        peso: sessionData.user.peso.toString(),
        altura: sessionData.user.altura.toString(),
      }));

      // Verificar si ya tiene un formulario
      const formularioRes = await fetch('/api/paciente/formulario-clinico');
      const formularioData = await formularioRes.json();

      if (formularioData.formulario) {
        setFormularioExistente(formularioData.formulario);
      }

      setLoading(false);
    } catch (error) {
      console.error('Error cargando datos:', error);
      router.push('/login');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnviando(true);

    try {
      const response = await fetch('/api/paciente/formulario-clinico', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || 'Error al enviar formulario');
        setEnviando(false);
        return;
      }

      setResultado(data);
      setMostrarResultado(true);
      setEnviando(false);
    } catch (error) {
      console.error('Error enviando formulario:', error);
      alert('Error de conexión');
      setEnviando(false);
    }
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

  // Mostrar formulario existente
  if (formularioExistente && !mostrarResultado) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavBar userName={`${paciente.nombre} ${paciente.apellidos}`} userRole="Paciente" />

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="card">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
              Estado de tu Evaluación Clínica
            </h1>

            <div className={`p-6 rounded-lg mb-6 ${
              formularioExistente.evaluacionPreliminar?.apto
                ? 'bg-green-50 border border-green-200'
                : 'bg-red-50 border border-red-200'
            }`}>
              <h2 className="text-xl font-semibold mb-4">
                {formularioExistente.evaluacionPreliminar?.apto
                  ? '✅ Evaluación Preliminar Positiva'
                  : '❌ No Apto para Medicación'}
              </h2>

              <div className="space-y-2 mb-4">
                {formularioExistente.evaluacionPreliminar?.motivos.map((motivo, idx) => (
                  <p key={idx} className="text-sm">• {motivo}</p>
                ))}
              </div>

              {formularioExistente.evaluacionPreliminar?.alertas && formularioExistente.evaluacionPreliminar.alertas.length > 0 && (
                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded">
                  <h3 className="font-semibold text-yellow-800 mb-2">Alertas:</h3>
                  {formularioExistente.evaluacionPreliminar.alertas.map((alerta, idx) => (
                    <p key={idx} className="text-sm text-yellow-700">• {alerta}</p>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-800 mb-2">Estado: {formularioExistente.estado.toUpperCase()}</h3>
              {formularioExistente.estado === 'pendiente' && (
                <p className="text-blue-700 text-sm">
                  Tu formulario está pendiente de revisión por un médico. Recibirás una respuesta pronto.
                </p>
              )}
              {formularioExistente.estado === 'evaluando' && (
                <p className="text-blue-700 text-sm">
                  Un médico está evaluando tu caso actualmente.
                </p>
              )}
              {formularioExistente.estado === 'aprobado' && (
                <p className="text-blue-700 text-sm">
                  Tu caso ha sido aprobado. Revisa la sección de prescripciones.
                </p>
              )}
            </div>

            <button
              onClick={() => router.push('/paciente/dashboard')}
              className="btn-primary"
            >
              Volver al Dashboard
            </button>
          </div>
        </main>
      </div>
    );
  }

  // Mostrar resultado después de enviar
  if (mostrarResultado && resultado) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavBar userName={`${paciente.nombre} ${paciente.apellidos}`} userRole="Paciente" />

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="card">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
              Resultado de la Evaluación
            </h1>

            <div className={`p-6 rounded-lg mb-6 ${
              resultado.evaluacionPreliminar.apto
                ? 'bg-green-50 border border-green-200'
                : 'bg-red-50 border border-red-200'
            }`}>
              <h2 className="text-xl font-semibold mb-4">
                {resultado.evaluacionPreliminar.apto
                  ? '✅ Evaluación Preliminar Positiva'
                  : '❌ No Apto para Medicación'}
              </h2>

              <div className="space-y-2 mb-4">
                {resultado.evaluacionPreliminar.motivos.map((motivo: string, idx: number) => (
                  <p key={idx} className="text-sm">• {motivo}</p>
                ))}
              </div>

              {resultado.evaluacionPreliminar.alertas.length > 0 && (
                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded">
                  <h3 className="font-semibold text-yellow-800 mb-2">Alertas para el médico:</h3>
                  {resultado.evaluacionPreliminar.alertas.map((alerta: string, idx: number) => (
                    <p key={idx} className="text-sm text-yellow-700">• {alerta}</p>
                  ))}
                </div>
              )}
            </div>

            {resultado.evaluacionPreliminar.apto && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-blue-700">
                  Tu formulario ha sido enviado y será revisado por un médico profesional.
                  Te notificaremos cuando tengamos una respuesta.
                </p>
              </div>
            )}

            <button
              onClick={() => router.push('/paciente/dashboard')}
              className="btn-primary"
            >
              Volver al Dashboard
            </button>
          </div>
        </main>
      </div>
    );
  }

  // Formulario nuevo
  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar userName={`${paciente.nombre} ${paciente.apellidos}`} userRole="Paciente" />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="card">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Formulario de Evaluación Clínica
          </h1>
          <p className="text-gray-600 mb-6">
            Este formulario nos ayudará a determinar si eres candidato/a para medicación para adelgazar
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Datos antropométricos */}
            <div className="border-b pb-4">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Datos Antropométricos</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Peso Actual (kg) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    className="input-field"
                    value={formData.peso}
                    onChange={(e) => setFormData({ ...formData, peso: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Altura (cm) *
                  </label>
                  <input
                    type="number"
                    required
                    className="input-field"
                    value={formData.altura}
                    onChange={(e) => setFormData({ ...formData, altura: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Perímetro Cintura (cm) *
                  </label>
                  <input
                    type="number"
                    required
                    className="input-field"
                    value={formData.perimetroCintura}
                    onChange={(e) => setFormData({ ...formData, perimetroCintura: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Antecedentes médicos */}
            <div className="border-b pb-4">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Antecedentes Médicos</h2>
              <div className="space-y-3">
                {[
                  { key: 'diabetes', label: 'Diabetes' },
                  { key: 'hipertension', label: 'Hipertensión arterial' },
                  { key: 'enfermedadCardiaca', label: 'Enfermedad cardíaca' },
                  { key: 'enfermedadRenal', label: 'Enfermedad renal' },
                  { key: 'enfermedadHepatica', label: 'Enfermedad hepática' },
                  { key: 'trastornosAlimenticios', label: 'Trastornos alimenticios (anorexia, bulimia)' },
                  { key: 'embarazo', label: 'Embarazo actual' },
                  { key: 'lactancia', label: 'Lactancia' },
                ].map(({ key, label }) => (
                  <label key={key} className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData[key as keyof typeof formData] as boolean}
                      onChange={(e) => setFormData({ ...formData, [key]: e.target.checked })}
                      className="w-5 h-5 text-primary focus:ring-primary border-gray-300 rounded"
                    />
                    <span className="text-gray-700">{label}</span>
                  </label>
                ))}
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Medicación Actual (separada por comas)
                </label>
                <textarea
                  className="input-field"
                  rows={3}
                  value={formData.medicacionActual}
                  onChange={(e) => setFormData({ ...formData, medicacionActual: e.target.value })}
                  placeholder="Ej: Metformina 850mg, Enalapril 10mg"
                />
              </div>
            </div>

            {/* Hábitos de vida */}
            <div className="border-b pb-4">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Hábitos de Vida</h2>
              <div className="space-y-4">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.tabaquismo}
                    onChange={(e) => setFormData({ ...formData, tabaquismo: e.target.checked })}
                    className="w-5 h-5 text-primary focus:ring-primary border-gray-300 rounded"
                  />
                  <span className="text-gray-700">Fumador/a</span>
                </label>

                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.alcohol}
                    onChange={(e) => setFormData({ ...formData, alcohol: e.target.checked })}
                    className="w-5 h-5 text-primary focus:ring-primary border-gray-300 rounded"
                  />
                  <span className="text-gray-700">Consumo regular de alcohol</span>
                </label>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nivel de Actividad Física *
                  </label>
                  <select
                    required
                    className="input-field"
                    value={formData.actividadFisica}
                    onChange={(e) => setFormData({ ...formData, actividadFisica: e.target.value })}
                  >
                    <option value="sedentario">Sedentario (poco o ningún ejercicio)</option>
                    <option value="ligera">Ligera (ejercicio 1-3 días/semana)</option>
                    <option value="moderada">Moderada (ejercicio 3-5 días/semana)</option>
                    <option value="intensa">Intensa (ejercicio 6-7 días/semana)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Intentos previos */}
            <div className="border-b pb-4">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Historial de Pérdida de Peso</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Describe tus intentos previos de pérdida de peso
                  </label>
                  <textarea
                    className="input-field"
                    rows={4}
                    value={formData.intentosPrevios}
                    onChange={(e) => setFormData({ ...formData, intentosPrevios: e.target.value })}
                    placeholder="Ej: He intentado dieta y ejercicio durante 6 meses sin resultados significativos..."
                  />
                </div>

                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.medicacionPreviaAdelgazar}
                    onChange={(e) => setFormData({ ...formData, medicacionPreviaAdelgazar: e.target.checked })}
                    className="w-5 h-5 text-primary focus:ring-primary border-gray-300 rounded"
                  />
                  <span className="text-gray-700">He usado medicación para adelgazar anteriormente</span>
                </label>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                <strong>Nota:</strong> Este formulario realizará una evaluación preliminar automática.
                Si cumples los criterios, un médico revisará tu caso personalmente antes de cualquier prescripción.
              </p>
            </div>

            <button
              type="submit"
              disabled={enviando}
              className="btn-primary w-full"
            >
              {enviando ? 'Enviando...' : 'Enviar Formulario'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

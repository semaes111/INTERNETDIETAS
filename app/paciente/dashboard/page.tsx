'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import NavBar from '@/components/NavBar';
import { Dieta, Paciente } from '@/lib/types';

export default function PacienteDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [paciente, setPaciente] = useState<Paciente | null>(null);
  const [dieta, setDieta] = useState<Dieta | null>(null);
  const [diaSeleccionado, setDiaSeleccionado] = useState('lunes');

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      // Obtener sesión y datos del paciente
      const sessionRes = await fetch('/api/auth/session');
      const sessionData = await sessionRes.json();

      if (!sessionData.user || sessionData.user.role !== 'paciente') {
        router.push('/login');
        return;
      }

      setPaciente(sessionData.user);

      // Obtener dieta
      const dietaRes = await fetch('/api/paciente/dieta');
      const dietaData = await dietaRes.json();
      setDieta(dietaData.dieta);

      setLoading(false);
    } catch (error) {
      console.error('Error cargando datos:', error);
      router.push('/login');
    }
  };

  const obtenerDiaActual = () => {
    const dias = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
    return dias[new Date().getDay()];
  };

  const calcularIMC = () => {
    if (!paciente) return 0;
    const alturaMetros = paciente.altura / 100;
    return (paciente.peso / (alturaMetros * alturaMetros)).toFixed(1);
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

  const planDiario = dieta?.planSemanal.find(p => p.diaSemana === diaSeleccionado);

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar userName={`${paciente.nombre} ${paciente.apellidos}`} userRole="Paciente" />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header con información del paciente */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Bienvenido/a, {paciente.nombre}
          </h1>
          <p className="text-gray-600">Panel de control de tu programa nutricional</p>
        </div>

        {/* Estadísticas del paciente */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Peso Actual</p>
            <p className="text-3xl font-bold text-primary">{paciente.peso} kg</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Peso Objetivo</p>
            <p className="text-3xl font-bold text-secondary">{paciente.objetivoPeso} kg</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">IMC</p>
            <p className="text-3xl font-bold text-gray-800">{calcularIMC()}</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Por Perder</p>
            <p className="text-3xl font-bold text-orange-500">
              {(paciente.peso - paciente.objetivoPeso).toFixed(1)} kg
            </p>
          </div>
        </div>

        {/* Acciones rápidas */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Link href="/paciente/formulario-clinico">
            <div className="card hover:shadow-xl transition-shadow cursor-pointer border-2 border-transparent hover:border-primary">
              <div className="flex items-center">
                <div className="text-4xl mr-4">💊</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    Evaluación para Medicación
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Completa el formulario clínico para saber si eres candidato/a
                  </p>
                </div>
              </div>
            </div>
          </Link>

          <Link href="/paciente/prescripciones">
            <div className="card hover:shadow-xl transition-shadow cursor-pointer border-2 border-transparent hover:border-secondary">
              <div className="flex items-center">
                <div className="text-4xl mr-4">📋</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    Mis Prescripciones
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Ver historial de prescripciones médicas
                  </p>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Dieta diaria */}
        {dieta ? (
          <div className="card">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Tu Plan de Alimentación
              </h2>
              <p className="text-gray-600">
                Objetivo: {dieta.caloriasObjetivo} kcal/día |
                Proteínas: {dieta.macronutrientes.proteinas}g |
                Carbohidratos: {dieta.macronutrientes.carbohidratos}g |
                Grasas: {dieta.macronutrientes.grasas}g
              </p>
            </div>

            {/* Selector de día */}
            <div className="mb-6">
              <div className="flex flex-wrap gap-2">
                {['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'].map(dia => (
                  <button
                    key={dia}
                    onClick={() => setDiaSeleccionado(dia)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                      diaSeleccionado === dia
                        ? 'bg-primary text-white'
                        : dia === obtenerDiaActual()
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {dia}
                    {dia === obtenerDiaActual() && ' (Hoy)'}
                  </button>
                ))}
              </div>
            </div>

            {/* Plan del día */}
            {planDiario ? (
              <div className="space-y-4">
                {planDiario.comidas.map((comida, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="text-lg font-semibold text-gray-800 capitalize">
                        {comida.tipo.replace('_', ' ')} - {comida.hora}
                      </h3>
                      <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                        {comida.calorias} kcal
                      </span>
                    </div>
                    <div className="space-y-2">
                      {comida.alimentos.map((alimento, aIdx) => (
                        <div key={aIdx} className="flex justify-between items-center text-sm">
                          <span className="text-gray-700">
                            • {alimento.nombre} ({alimento.cantidad})
                          </span>
                          <span className="text-gray-500">
                            {alimento.calorias} kcal | P: {alimento.proteinas}g | C: {alimento.carbohidratos}g | G: {alimento.grasas}g
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No hay plan disponible para este día.</p>
            )}

            {/* Observaciones */}
            {dieta.observaciones && (
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Observaciones:</h4>
                <p className="text-blue-700 text-sm">{dieta.observaciones}</p>
              </div>
            )}

            {/* Restricciones */}
            {dieta.restricciones.length > 0 && (
              <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <h4 className="font-semibold text-orange-800 mb-2">Restricciones:</h4>
                <div className="flex flex-wrap gap-2">
                  {dieta.restricciones.map((restriccion, idx) => (
                    <span key={idx} className="bg-orange-200 text-orange-800 px-3 py-1 rounded-full text-sm">
                      {restriccion}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="card text-center py-12">
            <div className="text-5xl mb-4">🥗</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Aún no tienes una dieta asignada
            </h3>
            <p className="text-gray-600 mb-6">
              Un nutricionista revisará tu caso y te asignará un plan personalizado pronto.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

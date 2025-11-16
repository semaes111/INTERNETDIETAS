import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            🏥 Consulta Online
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Dietas Personalizadas y Prescripción Médica
          </p>
          <p className="text-gray-500">
            Tu salud en manos de profesionales
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Sección Pacientes */}
          <div className="card hover:shadow-xl transition-shadow">
            <div className="text-center mb-6">
              <div className="text-5xl mb-4">👤</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Pacientes
              </h2>
              <p className="text-gray-600">
                Accede a tu dieta personalizada y consulta médica
              </p>
            </div>
            <div className="space-y-3">
              <Link href="/login" className="block">
                <button className="btn-primary w-full">
                  Iniciar Sesión
                </button>
              </Link>
              <Link href="/registro" className="block">
                <button className="btn-secondary w-full">
                  Registrarse
                </button>
              </Link>
            </div>
          </div>

          {/* Sección Médicos */}
          <div className="card hover:shadow-xl transition-shadow">
            <div className="text-center mb-6">
              <div className="text-5xl mb-4">⚕️</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Médicos/Nutricionistas
              </h2>
              <p className="text-gray-600">
                Gestiona consultas y prescripciones
              </p>
            </div>
            <div className="space-y-3">
              <Link href="/medico/login" className="block">
                <button className="btn-primary w-full">
                  Acceso Profesional
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Características */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl mb-2">🥗</div>
            <h3 className="font-semibold text-gray-800 mb-1">Dietas Personalizadas</h3>
            <p className="text-sm text-gray-600">Planes nutricionales adaptados a ti</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">💊</div>
            <h3 className="font-semibold text-gray-800 mb-1">Prescripción Médica</h3>
            <p className="text-sm text-gray-600">Evaluación profesional y medicación</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">📱</div>
            <h3 className="font-semibold text-gray-800 mb-1">100% Online</h3>
            <p className="text-sm text-gray-600">Accede desde cualquier lugar</p>
          </div>
        </div>
      </div>
    </main>
  )
}

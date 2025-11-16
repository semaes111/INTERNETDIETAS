'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function MedicoLoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Error al iniciar sesión');
        setLoading(false);
        return;
      }

      // Verificar que sea médico o nutricionista
      if (data.user.role === 'paciente') {
        setError('Esta área es solo para profesionales médicos');
        setLoading(false);
        return;
      }

      router.push('/medico/dashboard');
    } catch (err) {
      setError('Error de conexión. Intenta de nuevo.');
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="card">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">⚕️</div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Acceso Profesional
            </h1>
            <p className="text-gray-600">Médicos y Nutricionistas</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Profesional
              </label>
              <input
                type="email"
                required
                className="input-field"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="profesional@clinica.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contraseña
              </label>
              <input
                type="password"
                required
                className="input-field"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? 'Iniciando sesión...' : 'Acceder'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              <Link href="/" className="hover:underline">
                ← Volver al inicio
              </Link>
            </p>
          </div>

          <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded">
            <p className="text-sm text-blue-800 font-semibold mb-1">Demo Médico:</p>
            <p className="text-xs text-blue-700">Email: medico@demo.com</p>
            <p className="text-xs text-blue-700">Contraseña: password123</p>
            <p className="text-sm text-blue-800 font-semibold mt-2 mb-1">Demo Nutricionista:</p>
            <p className="text-xs text-blue-700">Email: nutricionista@demo.com</p>
            <p className="text-xs text-blue-700">Contraseña: password123</p>
          </div>
        </div>
      </div>
    </main>
  );
}

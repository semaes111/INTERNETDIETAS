# Consulta Online - Plataforma de Dietas y Prescripción Médica

Aplicación web completa para gestión de consultas médicas online, dietas personalizadas y prescripción médica para tratamientos de adelgazamiento.

## Características Principales

### Para Pacientes
- ✅ Registro y autenticación de usuario
- 📊 Panel de control personalizado con métricas (peso, IMC, objetivos)
- 🥗 Visualización de dieta diaria personalizada
- 📅 Planes nutricionales semanales detallados
- 📝 Formulario clínico de evaluación para medicación
- 🤖 Sistema de evaluación preliminar automática
- 💊 Gestión y visualización de prescripciones médicas
- 📱 Diseño responsive para móviles y tablets

### Para Médicos/Nutricionistas
- ⚕️ Acceso profesional separado
- 📋 Revisión de formularios clínicos pendientes
- 👥 Gestión de pacientes
- 💉 Creación y envío de prescripciones médicas
- 🔍 Visualización de antecedentes y alertas médicas
- ✍️ Sistema de evaluación y aprobación de tratamientos

### Sistema de Evaluación Automática
- Evaluación preliminar basada en criterios médicos (IMC, antecedentes)
- Detección automática de contraindicaciones
- Sistema de alertas para revisión médica
- Criterios de exclusión por embarazo, lactancia, enfermedades renales/hepáticas, etc.

## Tecnologías Utilizadas

- **Framework:** Next.js 14 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Autenticación:** JWT con jose
- **Encriptación:** bcryptjs para passwords
- **Base de datos:** Sistema simulado en memoria (producción requiere BD real)

## Instalación

1. Clonar el repositorio:
```bash
git clone <url-repositorio>
cd INTERNETDIETAS
```

2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar en modo desarrollo:
```bash
npm run dev
```

4. Abrir en el navegador:
```
http://localhost:3000
```

## Credenciales de Demo

### Paciente
- **Email:** paciente@demo.com
- **Contraseña:** password123

### Médico
- **Email:** medico@demo.com
- **Contraseña:** password123

### Nutricionista
- **Email:** nutricionista@demo.com
- **Contraseña:** password123

## Estructura del Proyecto

```
INTERNETDIETAS/
├── app/
│   ├── api/                      # API Routes
│   │   ├── auth/                 # Autenticación
│   │   ├── paciente/             # Endpoints de paciente
│   │   └── medico/               # Endpoints de médico
│   ├── paciente/                 # Páginas de paciente
│   │   ├── dashboard/
│   │   ├── formulario-clinico/
│   │   └── prescripciones/
│   ├── medico/                   # Páginas de médico
│   │   ├── login/
│   │   └── dashboard/
│   ├── login/                    # Login de paciente
│   ├── registro/                 # Registro de paciente
│   ├── layout.tsx
│   ├── page.tsx                  # Página principal
│   └── globals.css
├── components/                   # Componentes reutilizables
│   └── NavBar.tsx
├── lib/                          # Utilidades y lógica
│   ├── types.ts                  # Tipos TypeScript
│   ├── utils.ts                  # Funciones auxiliares
│   ├── auth.ts                   # Sistema de autenticación
│   └── data.ts                   # Datos simulados
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Flujo de Uso

### Para Pacientes

1. **Registro**
   - Ir a `/registro`
   - Completar datos personales y médicos
   - Automáticamente se crea la sesión

2. **Ver Dieta**
   - Dashboard muestra la dieta asignada
   - Selector de día de la semana
   - Detalles nutricionales por comida

3. **Solicitar Medicación**
   - Ir a "Evaluación para Medicación"
   - Completar formulario clínico
   - Evaluación automática preliminar
   - Esperar revisión médica

4. **Ver Prescripciones**
   - Acceder a "Mis Prescripciones"
   - Ver medicamentos prescritos
   - Indicaciones y recomendaciones

### Para Médicos/Nutricionistas

1. **Login**
   - Acceso desde `/medico/login`

2. **Revisar Casos**
   - Dashboard muestra formularios pendientes
   - Ver datos antropométricos y antecedentes
   - Revisar evaluación preliminar y alertas

3. **Prescribir**
   - Hacer clic en "Evaluar y Prescribir"
   - Agregar medicamentos con dosis y frecuencia
   - Incluir indicaciones y seguimiento
   - Enviar prescripción al paciente

## Sistema de Evaluación Preliminar

El sistema evalúa automáticamente si un paciente es candidato para medicación basándose en:

### Criterios de Exclusión Absolutos
- Embarazo
- Lactancia
- Trastornos alimenticios
- Enfermedad renal
- Enfermedad hepática
- IMC < 27 (sin comorbilidades)
- Edad < 18 años

### Criterios que Requieren Evaluación Especial
- IMC 27-30 con comorbilidades
- Diabetes
- Hipertensión
- Enfermedad cardíaca
- Medicación actual (posibles interacciones)
- Edad > 65 años

## Características de Seguridad

- Passwords hasheados con bcryptjs
- Sesiones JWT con tokens firmados
- Cookies httpOnly para prevenir XSS
- Validación de entrada en formularios
- Control de acceso basado en roles
- Verificación de autorización en API routes

## Producción

Para usar en producción, es necesario:

1. **Base de Datos Real**
   - Reemplazar `lib/data.ts` con conexión a BD (PostgreSQL, MongoDB, etc.)
   - Implementar modelos y queries

2. **Variables de Entorno**
   ```
   JWT_SECRET=tu-secreto-super-seguro-aqui
   DATABASE_URL=tu-conexion-bd
   ```

3. **Build y Deploy**
   ```bash
   npm run build
   npm start
   ```

## Mejoras Futuras Sugeridas

- Sistema de notificaciones (email/SMS)
- Chat en tiempo real médico-paciente
- Gráficos de evolución de peso
- Exportación de dietas en PDF
- Calculadora de calorías personalizada
- Sistema de recordatorios para medicación
- Integración con wearables (Fitbit, Apple Health)
- Sistema de citas online
- Pasarela de pago para consultas
- Base de datos real con ORM (Prisma)

## Soporte

Para reportar problemas o sugerencias, crear un issue en el repositorio.

## Licencia

MIT

---

**Advertencia Legal:** Esta aplicación es solo un prototipo con fines demostrativos. No debe usarse para prescripciones médicas reales sin la supervisión adecuada y cumplimiento de regulaciones sanitarias locales.

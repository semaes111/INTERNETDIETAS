import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Consulta Online - Dietas y Nutrición',
  description: 'Plataforma de consulta médica online para dietas personalizadas y prescripción médica',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="font-sans">{children}</body>
    </html>
  )
}

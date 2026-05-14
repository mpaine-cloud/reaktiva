import React from 'react';
import { Shield, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from './components/Logo';

export default function Privacidad() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="p-2 hover:bg-slate-100 rounded-lg transition-colors mr-2">
              <ArrowLeft className="w-5 h-5 text-slate-600" />
            </Link>
            <Logo className="w-8 h-8 text-sky-600" />
            <div className="flex flex-col">
              <span className="font-sans text-xl font-bold text-slate-900 tracking-tight">Reaktiva Recovery</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-500 hidden sm:flex">
            <Shield className="w-5 h-5" />
            <span className="text-sm font-medium">Sitio Seguro</span>
          </div>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-12 md:py-20">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-200">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">Política de Privacidad y Tratamiento de Datos</h1>
          <p className="text-slate-500 mb-10 text-lg">Última actualización: Mayo 2026</p>

          <div className="space-y-8 text-slate-600 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-4">1. Propósito de la Recopilación de Datos</h2>
              <p>
                En <strong>Reaktiva Recovery</strong>, recopilamos los datos proporcionados en nuestra Evaluación Biomecánica con el propósito exclusivo de analizar el impacto musculoesquelético y la fatiga derivada de su labor clínica. Esta información nos permite diseñar una propuesta terapéutica y preventiva, ajustada a su perfil médico o especialidad quirúrgica.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-4">2. Qué Información Recopilamos</h2>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Información de Contacto:</strong> Nombre, correo electrónico y número de teléfono (WhatsApp).</li>
                <li><strong>Información Profesional:</strong> Especialidad médica o quirúrgica.</li>
                <li><strong>Datos de Salud Preventiva:</strong> Zonas de tensión, frecuencia de dolor, impacto en procedimientos y formato terapéutico de interés.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-4">3. Consentimiento y Base Legal</h2>
              <p>
                El tratamiento de estos datos se basa en el consentimiento explícito que otorga al marcar la casilla de aceptación en el formulario, de acuerdo con las normativas chilenas de Protección de la Vida Privada (Ley N° 19.628) y las nuevas disposiciones vigentes en tratamiento de datos sensibles de la salud. Sus datos serán tratados con estricta confidencialidad médica.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-4">4. Seguridad y Almacenamiento</h2>
              <p>
                Sus datos son almacenados en infraestructura de nube segura, cifrados en tránsito y en reposo. Solo el personal clínico y administrativo autorizado de Reaktiva Recovery tiene acceso a estos registros de triaje, exclusivamente para fines de coordinación de la atención.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-4">5. Derechos del Titular (Derechos ARCO)</h2>
              <p className="mb-3">Como titular de los datos, usted tiene derecho a:</p>
              <ul className="list-disc pl-5 space-y-2 mb-4">
                <li><strong>Acceso:</strong> Solicitar los detalles de los datos que tenemos sobre usted.</li>
                <li><strong>Rectificación:</strong> Solicitar corrección de datos inexactos.</li>
                <li><strong>Cancelación:</strong> Solicitar la eliminación de sus registros.</li>
                <li><strong>Oposición:</strong> Retirar su consentimiento u oponerse al uso particular de sus datos.</li>
              </ul>
              <p>
                Para ejercer cualquiera de estos derechos, contáctenos directamente a través del correo electrónico jul.contreras@icloud.com o nuestras redes asociadas.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-4">6. No Difusión a Terceros</h2>
              <p>
                Reaktiva Recovery declara que <strong>no vende, arrienda ni transfiere</strong> sus datos personales a terceros, agencias de marketing o entidades no relacionadas con la prestación directa de nuestro servicio de recuperación biomecánica.
              </p>
            </section>
          </div>
        </div>
      </main>

      <footer className="py-8 border-t border-slate-200 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-[11px] text-slate-400 font-semibold">&copy; {new Date().getFullYear()} Reaktiva Recovery. Cumplimiento Normativo de Datos de Salud.</p>
        </div>
      </footer>
    </div>
  );
}

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ArrowRight, Check } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from './lib/firebase';
import { Link } from 'react-router-dom';
import { Logo } from './components/Logo';

// Helper for conditional tailwind classes
function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

type SurveyData = {
  name?: string;
  profession?: string;
  email?: string;
  whatsapp?: string;
  consent?: boolean;
  frecuencia?: string;
  zonas: string[];
  impacto?: string;
  interes?: string;
  formato?: string;
  insight?: string;
};

const chartData = [
  { name: 'Traumatología', value: 82 },
  { name: 'Cirugía General', value: 74 },
  { name: 'Neurocirugía', value: 91 },
  { name: 'Ginecología', value: 68 },
  { name: 'Plástica', value: 76 },
];

export default function App() {
  const [currentStep, setCurrentStep] = useState(0); // Setup 0 for personal data
  const [surveyData, setSurveyData] = useState<SurveyData>({ zonas: [], consent: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const totalSteps = 6;

  const handleOption = (key: keyof SurveyData, value: string, next: number) => {
    setSurveyData((prev) => ({ ...prev, [key]: value }));
    setCurrentStep(next);
  };

  const toggleZona = (zona: string) => {
    setSurveyData((prev) => {
      const exists = prev.zonas.includes(zona);
      if (exists) {
        return { ...prev, zonas: prev.zonas.filter((z) => z !== zona) };
      }
      return { ...prev, zonas: [...prev.zonas, zona] };
    });
  };

  const submitSurvey = async () => {
    setIsSubmitting(true);
    try {
      const payload = {
        ...surveyData,
        createdAt: serverTimestamp(),
      };
      
      await addDoc(collection(db, 'surveys'), payload);
      setCurrentStep(totalSteps + 1); // Success step
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'surveys');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetSurvey = () => {
    setSurveyData({ zonas: [], consent: false });
    setCurrentStep(0);
  };

  // Shared card classes
  const optionCardClass = "w-full p-5 md:p-6 text-left rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:border-sky-400 hover:bg-sky-50/50 hover:shadow-md";

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navegación */}
      <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Logo className="w-8 h-8 text-sky-600" />
            <div className="flex flex-col">
              <span className="font-sans text-xl font-bold text-slate-900 tracking-tight">Reaktiva Recovery</span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-sky-700 mt-0.5">Medicina Integrativa</span>
            </div>
          </div>
          <div className="hidden md:flex gap-4 items-center">
            <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-md border border-slate-200">
              Área Médica Quirúrgica
            </span>
            <Link to="/admin" className="text-xs font-semibold text-slate-400 hover:text-slate-600">Admin</Link>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 md:py-20">
        {/* Hero */}
        <section className="text-center mb-16">
          <h1 className="font-sans text-3xl md:text-5xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
            Optimización del Rendimiento <br className="hidden md:block" /> y Salud del Cirujano
          </h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed font-medium">
            Evaluación biomecánica clínica. Analizamos su fatiga y sobrecarga funcional para diseñar protocolos de recuperación post-pabellón.
          </p>
        </section>

        {/* Contenedor de la Encuesta */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden mb-24 relative">
          
          {/* Barra de Progreso Superior */}
          {currentStep > 0 && currentStep <= totalSteps && (
            <div className="bg-slate-50 p-5 border-b border-slate-100">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-widest">
                  Paso {currentStep} de {totalSteps}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">Tiempo estimado: 45s</span>
              </div>
              <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-sky-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((currentStep / totalSteps) * 100, 100)}%` }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                />
              </div>
            </div>
          )}

          {/* Área de Preguntas */}
          <div className="p-8 md:p-12 min-h-[400px] flex flex-col justify-center relative overflow-hidden">
            <AnimatePresence mode="wait">
              
              {currentStep === 0 && (
                <motion.div
                  key="step0"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-slate-800 mb-2">Datos del Especialista</h2>
                  <p className="text-slate-500 text-sm mb-8 font-medium">Para iniciar, por favor ingrese sus datos de contacto.</p>
                  
                  <div className="space-y-4 mb-8">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1" htmlFor="name">Nombre Completo</label>
                      <input id="name" type="text" value={surveyData.name || ''} onChange={e => setSurveyData({...surveyData, name: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all" placeholder="Dr/Dra." />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1" htmlFor="profession">Especialidad Quirúrgica</label>
                      <input id="profession" type="text" value={surveyData.profession || ''} onChange={e => setSurveyData({...surveyData, profession: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all" placeholder="Ej: Cirugía General" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1" htmlFor="email">Correo Electrónico</label>
                        <input id="email" type="email" value={surveyData.email || ''} onChange={e => setSurveyData({...surveyData, email: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all" placeholder="correo@ejemplo.com" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1" htmlFor="whatsapp">WhatsApp (Opcional)</label>
                        <input id="whatsapp" type="tel" value={surveyData.whatsapp || ''} onChange={e => setSurveyData({...surveyData, whatsapp: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-200 outline-none transition-all" placeholder="+56 9 1234 5678" />
                      </div>
                    </div>
                    
                    <div className="pt-4 flex items-start gap-3">
                      <div className="flex items-center h-5">
                        <input id="consent" type="checkbox" checked={surveyData.consent || false} onChange={e => setSurveyData({...surveyData, consent: e.target.checked})} className="w-5 h-5 border-slate-300 rounded text-sky-600 focus:ring-sky-500 cursor-pointer" />
                      </div>
                      <label htmlFor="consent" className="text-xs text-slate-500 font-medium cursor-pointer leading-tight">
                        Autorizo el tratamiento de mis datos personales de acuerdo con la <Link to="/privacidad" target="_blank" className="text-sky-600 underline">Ley de Protección de Datos</Link> para fines de esta evaluación clínica y propuesta de servicio.
                      </label>
                    </div>
                  </div>

                  <button 
                    onClick={() => setCurrentStep(1)}
                    disabled={!surveyData.name || !surveyData.profession || !surveyData.email || !surveyData.consent}
                    className="w-full bg-slate-900 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-lg text-base flex items-center justify-center gap-2"
                  >
                    Comenzar Evaluación <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}

              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-slate-800 mb-8">¿Con qué frecuencia experimenta fatiga o dolor post-pabellón?</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button onClick={() => handleOption('frecuencia', 'Nunca', 2)} className={cn(optionCardClass, "font-semibold text-slate-700")}>Nunca</button>
                    <button onClick={() => handleOption('frecuencia', '1 vez por semana', 2)} className={cn(optionCardClass, "font-semibold text-slate-700")}>1 a 2 veces por semana</button>
                    <button onClick={() => handleOption('frecuencia', 'Varias veces por semana', 2)} className={cn(optionCardClass, "font-semibold text-slate-700")}>3 a 4 veces por semana</button>
                    <button onClick={() => handleOption('frecuencia', 'Todos los días', 2)} className={cn(optionCardClass, "font-bold text-sky-700 border-sky-200 bg-sky-50")}>Prácticamente a diario</button>
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-slate-800 mb-2">¿En qué segmentos corporales concentra mayor tensión?</h2>
                  <p className="text-slate-500 text-sm mb-8 font-medium">Seleccione uno o más segmentos afectados (mínimo 1).</p>
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
                    {['Cervical', 'Dorsal / Escapular', 'Lumbar', 'Hombros (Manguito)', 'Carpiano / Muñecas', 'Cefalea Tensional', 'Piernas cansadas'].map(zona => (
                      <label key={zona} className={cn(
                        "p-4 rounded-xl cursor-pointer flex items-center gap-3 border transition-all duration-200 select-none",
                        surveyData.zonas.includes(zona) ? "border-sky-500 bg-sky-50 shadow-sm" : "border-slate-200 bg-white hover:border-slate-300"
                      )} onClick={(e) => { e.preventDefault(); toggleZona(zona); }}>
                        <div className={cn(
                          "w-5 h-5 rounded lg flex items-center justify-center border transition-colors flex-shrink-0",
                          surveyData.zonas.includes(zona) ? "bg-sky-600 border-sky-600 text-white" : "border-slate-300 bg-white"
                        )}>
                          {surveyData.zonas.includes(zona) && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                        </div>
                        <span className="text-sm font-semibold text-slate-700 leading-tight">{zona}</span>
                      </label>
                    ))}
                  </div>
                  <button 
                    onClick={() => setCurrentStep(3)}
                    disabled={surveyData.zonas.length === 0}
                    className="w-full bg-slate-900 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-lg text-base flex items-center justify-center gap-2"
                  >
                    Continuar <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-slate-800 mb-8">¿El dolor repercute en su concentración durante procedimientos extensos?</h2>
                  <div className="space-y-3">
                    <button onClick={() => handleOption('impacto', 'Nunca', 4)} className={cn(optionCardClass, "font-semibold")}>Sin repercusión clínica</button>
                    <button onClick={() => handleOption('impacto', 'Levemente', 4)} className={cn(optionCardClass, "font-semibold")}>Repercusión leve, no invalidante</button>
                    <button onClick={() => handleOption('impacto', 'Moderadamente', 4)} className={cn(optionCardClass, "font-semibold")}>Repercusión moderada (precisa ajustes posturales)</button>
                    <button onClick={() => handleOption('impacto', 'Mucho', 4)} className={cn(optionCardClass, "font-bold text-sky-700 border-sky-200 bg-sky-50")}>Repercusión severa (distracción significativa)</button>
                  </div>
                </motion.div>
              )}

              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-slate-800 mb-8">¿Valoraría implementar un protocolo clínico de recuperación física?</h2>
                  <div className="grid grid-cols-1 gap-3">
                    <button onClick={() => handleOption('interes', 'Sí', 5)} className="p-6 rounded-xl bg-sky-600 text-white font-bold flex justify-between items-center shadow-lg shadow-sky-600/20 hover:bg-sky-700 transition-all group">
                      <span className="text-base">Sí, definitivo</span>
                      <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button onClick={() => handleOption('interes', 'Tal vez', 5)} className={cn(optionCardClass, "font-semibold text-slate-700")}>Requeriría evidencia o evaluación piloto previa</button>
                    <button onClick={() => handleOption('interes', 'No', 5)} className={cn(optionCardClass, "text-slate-500 font-medium")}>No por el momento</button>
                  </div>
                </motion.div>
              )}

              {currentStep === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-slate-800 mb-8">¿Qué modalidad asistencial se adapta a su agenda clínica?</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <button onClick={() => handleOption('formato', 'Clínica', 6)} className={cn(optionCardClass, "font-semibold")}>Atención en módulo (Box/Consulta)</button>
                    <button onClick={() => handleOption('formato', 'Express', 6)} className={cn(optionCardClass, "font-semibold")}>Protocolo flash (30 min intrahospitalario)</button>
                    <button onClick={() => handleOption('formato', 'Preventivo', 6)} className={cn(optionCardClass, "font-semibold")}>Programa de mantenimiento mensual</button>
                    <button onClick={() => handleOption('formato', 'Post-Pabellon', 6)} className={cn(optionCardClass, "font-bold text-sky-700 border-sky-200 bg-sky-50")}>Intervención post-pabellón inmediata</button>
                  </div>
                </motion.div>
              )}

              {currentStep === 6 && (
                <motion.div
                  key="step6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-slate-800 mb-2">Comentarios Adicionales (Opcional)</h2>
                  <p className="text-slate-500 mb-8 font-medium">Precise cualquier diagnóstico o requerimiento clínico específico que considere relevante.</p>
                  <textarea 
                    value={surveyData.insight || ''}
                    onChange={(e) => setSurveyData(prev => ({...prev, insight: e.target.value}))}
                    className="w-full border border-slate-300 rounded-xl p-5 h-32 focus:border-sky-500 focus:ring-4 focus:ring-sky-50 outline-none transition-all mb-8 bg-white resize-none font-medium placeholder:text-slate-400 placeholder:font-normal text-slate-800" 
                    placeholder="Ej: Hernia HNP C5-C6 tratada hace 2 años, dolor irradiado leve..."
                  />
                  <button disabled={isSubmitting} onClick={submitSurvey} className="w-full bg-sky-600 disabled:opacity-50 text-white py-4 rounded-xl font-bold shadow-lg shadow-sky-600/20 hover:bg-sky-700 transition-colors text-base">
                    {isSubmitting ? 'Procesando...' : 'Procesar Evaluación'}
                  </button>
                </motion.div>
              )}

              {currentStep > totalSteps && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="text-center py-10"
                >
                  <div className="w-20 h-20 bg-sky-50 text-sky-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-sky-100">
                    <Check className="w-10 h-10" strokeWidth={3} />
                  </div>
                  <h2 className="font-sans text-2xl md:text-3xl text-slate-900 mb-3 font-bold tracking-tight">Evaluación Registrada</h2>
                  <p className="text-slate-500 mb-10 leading-relaxed max-w-md mx-auto font-medium">
                    Hemos procesado sus datos de triaje biomecánico. El equipo clínico de Reaktiva Recovery coordinará una propuesta de soporte a la brevedad.
                  </p>
                  <button onClick={resetSurvey} className="text-sky-600 font-bold hover:text-sky-800 transition py-2 px-4 rounded-lg hover:bg-sky-50">
                    Registrar nuevo paciente
                  </button>
                </motion.div>
              )}

            </AnimatePresence>
          </div>
        </div>

        {/* Evidencia Clínica / Seccion Contexto */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h3 className="font-sans text-2xl md:text-3xl text-slate-900 mb-6 leading-tight font-bold tracking-tight">Fundamento Clínico para la <br />Alta Complejidad Quirúrgica</h3>
            <p className="text-slate-600 mb-8 leading-relaxed font-medium">
              Investigaciones recientes evidencian que el estrés postural prolonado intraoperatorio agudiza los niveles de cortisol y la fatiga funcional. Nuestro modelo integrativo mitiga patologías musculoesqueléticas prevalentes.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              <div className="p-5 border-l-4 border-sky-600 bg-white shadow-sm rounded-r-xl border border-y-slate-100 border-r-slate-100">
                <span className="block text-2xl font-bold text-sky-700 mb-1">-40%</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Desgaste Articular</span>
              </div>
              <div className="p-5 border-l-4 border-slate-400 bg-white shadow-sm rounded-r-xl border border-y-slate-100 border-r-slate-100">
                <span className="block text-2xl font-bold text-slate-800 mb-1">+25%</span>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Recuperación Fascial</span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-6 text-center">Incidencia de Dolor Musculoesquelético</h4>
            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }} 
                    interval={0}
                    angle={-35}
                    textAnchor="end"
                    height={50}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: '#94a3b8' }} 
                    domain={[0, 100]}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f1f5f9' }}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', fontWeight: 600, fontSize: '12px' }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={32}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.value > 85 ? '#0284c7' : entry.value > 75 ? '#38bdf8' : '#cbd5e1'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[10px] text-center text-slate-400 mt-4 font-medium">
              Prevalencia de dolor cervical crónico reportado por especialidad quirúrgica.
            </p>
          </div>
        </section>

        {/* CTA Redes */}
        <section className="mt-24 bg-slate-900 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <span className="text-sky-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block">Portal Clínico Estandarizado</span>
            <h2 className="font-sans text-2xl md:text-4xl mb-8 font-bold tracking-tight">Soporte Biomecánico <br className="hidden md:block"/>Especializado</h2>
            <a href="https://www.instagram.com/reaktiva_recovery" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-sky-50 transition-colors shadow-md text-sm md:text-base">
              <span>Contactar Especialista</span>
              <ArrowRight className="w-4 h-4 text-sky-600" />
            </a>
          </div>
        </section>

      </main>

      <footer className="py-8 border-t border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 md:items-start flex-col sm:flex-row">
            <Logo className="w-6 h-6 text-slate-400 hidden sm:block" />
            <div className="flex flex-col items-center sm:items-start">
              <span className="font-sans text-lg font-bold text-slate-800 tracking-tight">Reaktiva Recovery</span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-slate-500 font-bold mt-1">División Clínica Integrativa</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 font-semibold">&copy; {new Date().getFullYear()} Registro Clínico. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

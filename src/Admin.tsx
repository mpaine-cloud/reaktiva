import React, { useEffect, useState } from 'react';
import { collection, query, getDocs, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { db, auth, handleFirestoreError, OperationType } from './lib/firebase';
import { ArrowLeft, LogOut, Database, Download, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import * as XLSX from 'xlsx';

export default function Admin() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [surveys, setSurveys] = useState<any[]>([]);

  const formatoMap: Record<string, string> = {
    'Clínica': 'Atención en módulo (Box/Consulta)',
    'Express': 'Protocolo flash (30 min intrahospitalario)',
    'Preventivo': 'Programa de mantenimiento mensual',
    'Post-Pabellon': 'Intervención post-pabellón inmediata',
    // Legacy maps
    'in-situ': 'Soporte Presencial (En clínica / Box)',
    'telemedicina': 'Programa Híbrido (Pautas guiadas + Control online)',
    'asesoria': 'Asesoría Ergonómica de Quirófano'
  };

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(user => {
      const adminEmails = ['m.painecura.g@gmail.com', 'jcontreras.ktr@gmail.com'];
      if (user && user.email && adminEmails.includes(user.email)) {
        setIsAdmin(true);
        fetchSurveys();
      } else {
        setIsAdmin(false);
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const login = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error: any) {
      console.error(error);
      alert('Error al iniciar sesión: ' + (error.message || 'Inténtelo de nuevo.'));
    }
  };

  const logout = () => signOut(auth);

  const fetchSurveys = async () => {
    try {
      const q = query(collection(db, 'surveys'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setSurveys(data);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'surveys');
    } finally {
      setLoading(false);
    }
  };

  const downloadExcel = () => {
    const dataToExport = surveys.map(s => ({
      Fecha: s.createdAt?.toDate ? s.createdAt.toDate().toLocaleDateString() : new Date(s.createdAt).toLocaleDateString(),
      Nombre: s.name,
      Profesión: s.profession,
      Email: s.email,
      WhatsApp: s.whatsapp || 'N/A',
      Frecuencia: s.frecuencia || 'N/A',
      Zonas: s.zonas ? s.zonas.join(', ') : 'N/A',
      Impacto: s.impacto || 'N/A',
      Interés: s.interes || 'N/A',
      Formato: formatoMap[s.formato] || s.formato || 'N/A',
      Comentarios: s.insight || 'N/A',
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Evaluaciones");
    
    XLSX.writeFile(workbook, "Resultados_Clinicos_Reaktiva.xlsx");
  };

  const deleteSurvey = async (id: string) => {
    if (window.confirm('¿Está seguro de que desea eliminar permanentemente esta evaluación? Esta acción no se puede deshacer.')) {
      try {
        await deleteDoc(doc(db, 'surveys', id));
        setSurveys(surveys.filter(s => s.id !== id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `surveys/${id}`);
      }
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-50"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-600"></div></div>;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-sm w-full text-center border border-slate-100">
          <Database className="w-12 h-12 text-sky-600 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-800 mb-2">Panel Admin</h1>
          <p className="text-slate-500 mb-8 font-medium">Solo acceso autorizado.</p>
          <button onClick={login} className="w-full bg-slate-900 text-white font-bold py-3 px-4 rounded-xl hover:bg-slate-800 transition-colors">
            Acceder con Google
          </button>
          <div className="mt-6">
            <Link to="/" className="text-sm text-sky-600 font-medium hover:text-sky-700">Volver a la encuesta</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Link to="/" className="p-2 hover:bg-slate-100 rounded-lg transition-colors"><ArrowLeft className="w-5 h-5 text-slate-600" /></Link>
            <h1 className="text-xl font-bold text-slate-800">Panel de Resultados Clínicos</h1>
          </div>
          <button onClick={logout} className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900">
            <LogOut className="w-4 h-4" /> Salir
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center bg-slate-50/50">
            <h2 className="text-lg font-bold text-slate-800">Evaluaciones Registradas ({surveys.length})</h2>
            <div className="flex items-center gap-4">
              <button onClick={downloadExcel} className="flex items-center gap-2 text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg transition-colors">
                <Download className="w-4 h-4" /> Exportar Excel
              </button>
              <button onClick={fetchSurveys} className="text-sm font-semibold text-sky-600 hover:text-sky-800">Actualizar</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 font-semibold uppercase text-xs">
                <tr>
                  <th className="px-6 py-4">Fecha</th>
                  <th className="px-6 py-4">Profesional</th>
                  <th className="px-6 py-4">Contacto</th>
                  <th className="px-6 py-4">Frecuencia</th>
                  <th className="px-6 py-4">Zonas</th>
                  <th className="px-6 py-4">Impacto</th>
                  <th className="px-6 py-4">Interés</th>
                  <th className="px-6 py-4">Formato</th>
                  <th className="px-6 py-4 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {surveys.map(s => (
                  <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-slate-500">
                      {s.createdAt?.toDate ? s.createdAt.toDate().toLocaleDateString() : new Date(s.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-800">{s.name}</div>
                      <div className="text-slate-500">{s.profession}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-slate-800">{s.email}</div>
                      <div className="text-slate-500">{s.whatsapp}</div>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-700">{s.frecuencia || '-'}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {s.zonas?.map((z: string) => <span key={z} className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs">{z}</span>)}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-700">{s.impacto || '-'}</td>
                    <td className="px-6 py-4 font-medium text-slate-700">{s.interes || '-'}</td>
                    <td className="px-6 py-4 font-medium text-slate-700">{formatoMap[s.formato] || s.formato || '-'}</td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => deleteSurvey(s.id)}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Eliminar evaluación"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
                {surveys.length === 0 && (
                  <tr>
                    <td colSpan={9} className="px-6 py-12 text-center text-slate-500 font-medium">No se han registrado evaluaciones todavía.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

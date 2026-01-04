
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import PatientForm from './components/PatientForm';
import AppointmentManager from './components/AppointmentManager';
import ProductManager from './components/ProductManager';
import BillingManager from './components/BillingManager';
import { MedicalRecord, Module, Medication, Appointment, ProductService, Invoice } from './types';
import { 
  Plus, 
  Search, 
  Pill, 
  Activity, 
  Scissors, 
  Trash2, 
  Edit2, 
  Hospital, 
  CalendarDays, 
  Package, 
  Receipt,
  PawPrint
} from 'lucide-react';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<Module>('DASHBOARD');
  const [patients, setPatients] = useState<MedicalRecord[]>([]);
  const [medications, setMedications] = useState<Medication[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [products, setProducts] = useState<ProductService[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  
  const [isAddingPatient, setIsAddingPatient] = useState(false);
  const [editingPatient, setEditingPatient] = useState<MedicalRecord | null>(null);
  const [isAddingMed, setIsAddingMed] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Local storage persistence
  useEffect(() => {
    const saved = localStorage.getItem('zona_pet_data_v3');
    if (saved) {
      const { p, m, a, pr, i } = JSON.parse(saved);
      setPatients(p || []);
      setMedications(m || []);
      setAppointments(a || []);
      setProducts(pr || []);
      setInvoices(i || []);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('zona_pet_data_v3', JSON.stringify({ 
      p: patients, 
      m: medications, 
      a: appointments, 
      pr: products, 
      i: invoices 
    }));
  }, [patients, medications, appointments, products, invoices]);

  const handleSavePatient = (data: MedicalRecord) => {
    if (editingPatient) {
      setPatients(prev => prev.map(p => p.id === data.id ? data : p));
    } else {
      setPatients(prev => [data, ...prev]);
    }
    setIsAddingPatient(false);
    setEditingPatient(null);
  };

  const handleAddMedication = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newMed: Medication = {
      id: crypto.randomUUID(),
      nombre: formData.get('nombre') as string,
      precio: parseFloat(formData.get('precio') as string),
      especificaciones: formData.get('specs') as string,
    };
    setMedications(prev => [newMed, ...prev]);
    setIsAddingMed(false);
  };

  const filteredPatients = patients.filter(p => 
    p.patientData.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.ownerData.nombreCompleto.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0A2647] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-w-4xl w-full">
          <div className="bg-blue-600 p-12 text-white flex flex-col items-center justify-center md:w-1/2">
             <div className="w-32 h-32 rounded-full bg-white flex items-center justify-center mb-6 shadow-xl">
               <PawPrint size={64} className="text-blue-600" />
             </div>
            <h1 className="text-3xl font-bold mb-2">ZONA PET</h1>
            <p className="text-blue-100 text-center text-sm">Software Profesional para Clínicas Veterinarias</p>
          </div>
          <div className="p-12 md:w-1/2">
            <h2 className="text-2xl font-bold text-slate-800 mb-8">Iniciar Sesión</h2>
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsAuthenticated(true); }}>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-600">Usuario</label>
                <input className="w-full px-4 py-3 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="admin@zonapet.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-600">Contraseña</label>
                <input className="w-full px-4 py-3 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" type="password" placeholder="••••••••" />
              </div>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-200">
                Acceder al Panel
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Layout activeModule={activeModule} setActiveModule={setActiveModule} onLogout={() => setIsAuthenticated(false)}>
      
      {/* Dashboard View */}
      {activeModule === 'DASHBOARD' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard label="Pacientes Totales" value={patients.length} icon={Activity} color="bg-blue-500" />
            <StatsCard label="Citas Hoy" value={appointments.filter(a => a.date === new Date().toISOString().split('T')[0]).length} icon={CalendarDays} color="bg-cyan-500" />
            <StatsCard label="Ventas Totales" value={invoices.length} icon={Receipt} color="bg-emerald-500" />
            <StatsCard label="Farmacia" value={medications.length} icon={Pill} color="bg-amber-500" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-sm border p-8">
              <h3 className="text-lg font-bold text-slate-800 mb-6">Atención Reciente</h3>
              <div className="space-y-4">
                {patients.slice(0, 5).map(p => (
                  <div key={p.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                        {p.patientData.nombre[0]}
                      </div>
                      <div>
                        <p className="font-bold text-slate-700">{p.patientData.nombre}</p>
                        <p className="text-sm text-slate-500">{p.patientData.especie} • {p.patientData.raza}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-slate-600">{new Date(p.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                ))}
                {patients.length === 0 && <p className="text-center text-slate-400 py-8">No hay registros recientes.</p>}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border p-8">
              <h3 className="text-lg font-bold text-slate-800 mb-6">Próximas Citas</h3>
              <div className="space-y-4">
                {appointments.filter(a => a.status === 'PROGRAMADA').slice(0, 5).map(a => (
                  <div key={a.id} className="flex items-center justify-between p-4 border-l-4 border-cyan-500 bg-slate-50 rounded-r-xl">
                    <div>
                      <p className="font-bold text-slate-700">{a.patientName}</p>
                      <p className="text-xs text-slate-500 uppercase">{a.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-cyan-600">{a.time}</p>
                      <p className="text-xs text-slate-400">{a.date}</p>
                    </div>
                  </div>
                ))}
                {appointments.filter(a => a.status === 'PROGRAMADA').length === 0 && <p className="text-center text-slate-400 py-8">No hay citas programadas.</p>}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Module: ADMISION */}
      {activeModule === 'ADMISION' && (
        <AppointmentManager 
          appointments={appointments} 
          patients={patients}
          onAddAppointment={(apt) => setAppointments(prev => [apt, ...prev])}
          onUpdateStatus={(id, status) => setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a))}
          onViewPatient={(id) => {
            const patient = patients.find(p => p.patientId === id);
            if (patient) setEditingPatient(patient);
          }}
        />
      )}

      {/* Module: PRODUCTOS */}
      {activeModule === 'PRODUCTOS' && (
        <ProductManager 
          items={products} 
          onAddItem={(item) => setProducts(prev => [item, ...prev])}
          onDeleteItem={(id) => setProducts(prev => prev.filter(i => i.id !== id))}
        />
      )}

      {/* Module: FACTURACION */}
      {activeModule === 'FACTURACION' && (
        <BillingManager 
          products={products}
          medications={medications}
          patients={patients}
          onSaveInvoice={(inv) => setInvoices(prev => [inv, ...prev])}
        />
      )}

      {/* Module: CONSULTA, HOSPITALIZACION, CIRUGIA, IMAGENOLOGIA */}
      {(activeModule === 'CONSULTA' || activeModule === 'HOSPITALIZACION' || activeModule === 'CIRUGIA' || activeModule === 'IMAGENOLOGIA') && !isAddingPatient && !editingPatient && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                className="w-full pl-12 pr-4 py-3 bg-white border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none" 
                placeholder="Buscar por nombre o propietario..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            {activeModule === 'CONSULTA' && (
              <button 
                onClick={() => setIsAddingPatient(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2 px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all"
              >
                <Plus size={20} /> Nuevo Paciente
              </button>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold">
                <tr>
                  <th className="px-6 py-4">Paciente</th>
                  <th className="px-6 py-4">Propietario</th>
                  <th className="px-6 py-4">Motivo / Estado</th>
                  <th className="px-6 py-4">Fecha</th>
                  <th className="px-6 py-4 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y text-slate-600">
                {filteredPatients.map(p => (
                  <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                          {p.patientData.nombre[0]}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{p.patientData.nombre}</p>
                          <p className="text-xs">{p.patientData.especie} • {p.patientData.raza}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-medium">{p.ownerData.nombreCompleto}</p>
                      <p className="text-xs">{p.ownerData.telefonoPrincipal}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm line-clamp-1">{p.motivoConsulta}</p>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {new Date(p.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        <button onClick={() => setEditingPatient(p)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg" title="Editar / Ver Historia">
                          <Edit2 size={18} />
                        </button>
                        <button onClick={() => setPatients(prev => prev.filter(item => item.id !== p.id))} className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg" title="Eliminar">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Module: MEDICAMENTOS */}
      {activeModule === 'MEDICAMENTOS' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
             <div className="relative w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input className="w-full pl-12 pr-4 py-3 bg-white border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Buscar medicamento..." />
            </div>
            <button onClick={() => setIsAddingMed(true)} className="bg-amber-500 hover:bg-amber-600 text-white flex items-center gap-2 px-6 py-3 rounded-xl font-bold shadow-lg shadow-amber-200 transition-all">
              <Plus size={20} /> Nuevo Medicamento
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
             <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold">
                <tr>
                  <th className="px-6 py-4">Medicamento</th>
                  <th className="px-6 py-4">Especificaciones</th>
                  <th className="px-6 py-4">Precio</th>
                  <th className="px-6 py-4 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {medications.map(m => (
                  <tr key={m.id}>
                    <td className="px-6 py-4 font-bold text-slate-700">{m.nombre}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{m.especificaciones}</td>
                    <td className="px-6 py-4 text-emerald-600 font-bold">${m.precio.toLocaleString()}</td>
                    <td className="px-6 py-4 text-center">
                      <button onClick={() => setMedications(prev => prev.filter(i => i.id !== m.id))} className="text-rose-500 p-2 hover:bg-rose-50 rounded-lg">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Forms Overlay */}
      {(isAddingPatient || editingPatient) && (
        <div className="fixed inset-0 z-[70] bg-slate-900/50 backdrop-blur-sm overflow-y-auto p-4 md:p-8">
          <PatientForm 
            initialData={editingPatient || undefined} 
            onSave={handleSavePatient} 
            onCancel={() => { setIsAddingPatient(false); setEditingPatient(null); }}
          />
        </div>
      )}

      {/* Medication Dialog */}
      {isAddingMed && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Añadir Medicamento</h3>
            <form onSubmit={handleAddMedication} className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-600">Nombre</label>
                <input name="nombre" required className="w-full px-4 py-2 bg-slate-50 border rounded-xl" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-600">Precio</label>
                <input name="precio" type="number" required className="w-full px-4 py-2 bg-slate-50 border rounded-xl" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-600">Especificaciones</label>
                <textarea name="specs" required className="w-full px-4 py-2 bg-slate-50 border rounded-xl min-h-[100px]" />
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsAddingMed(false)} className="flex-1 py-3 text-slate-600 font-bold">Cancelar</button>
                <button type="submit" className="flex-1 py-3 bg-amber-500 text-white rounded-xl font-bold shadow-lg shadow-amber-200">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

const StatsCard = ({ label, value, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-6">
    <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center text-white shadow-lg shadow-slate-100`}>
      <Icon size={28} />
    </div>
    <div>
      <p className="text-slate-500 text-sm font-medium">{label}</p>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
    </div>
  </div>
);

export default App;

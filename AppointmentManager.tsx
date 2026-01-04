
import React, { useState } from 'react';
import { Appointment, MedicalRecord } from '../types';
import { Plus, Calendar, Clock, User, Info, CheckCircle, XCircle, ChevronRight } from 'lucide-react';

interface AppointmentManagerProps {
  appointments: Appointment[];
  patients: MedicalRecord[];
  onAddAppointment: (appointment: Appointment) => void;
  onUpdateStatus: (id: string, status: Appointment['status']) => void;
  onViewPatient: (id: string) => void;
}

const AppointmentManager: React.FC<AppointmentManagerProps> = ({ 
  appointments, 
  patients, 
  onAddAppointment, 
  onUpdateStatus,
  onViewPatient
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAppointment, setNewAppointment] = useState<Partial<Appointment>>({
    type: 'CONSULTA',
    status: 'PROGRAMADA',
    date: new Date().toISOString().split('T')[0],
    time: '08:00'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const patient = patients.find(p => p.patientId === newAppointment.patientId);
    if (!patient) return;

    onAddAppointment({
      ...newAppointment,
      id: crypto.randomUUID(),
      patientName: patient.patientData.nombre,
      ownerName: patient.ownerData.nombreCompleto,
    } as Appointment);
    setShowAddModal(false);
  };

  const getStatusColor = (status: Appointment['status']) => {
    switch (status) {
      case 'PROGRAMADA': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'COMPLETADA': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'CANCELADA': return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getTypeLabel = (type: Appointment['type']) => {
    switch (type) {
      case 'CONSULTA': return 'Consulta General';
      case 'CIRUGIA': return 'Procedimiento Quirúrgico';
      case 'IMAGENOLOGIA': return 'Imagenología / Laboratorio';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-slate-800">Agenda del Día</h3>
          <p className="text-slate-500">Gestión de admisiones y programación de pacientes</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-cyan-600 hover:bg-cyan-700 text-white flex items-center gap-2 px-6 py-3 rounded-xl font-bold shadow-lg shadow-cyan-100 transition-all"
        >
          <Plus size={20} /> Programar Cita
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {['PROGRAMADA', 'COMPLETADA', 'CANCELADA'].map((status) => (
          <div key={status} className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <h4 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
              <span className={`w-3 h-3 rounded-full ${status === 'PROGRAMADA' ? 'bg-blue-500' : status === 'COMPLETADA' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
              {status}
            </h4>
            <div className="space-y-4">
              {appointments.filter(a => a.status === status).map(apt => (
                <div key={apt.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <div className="bg-slate-100 px-2 py-1 rounded text-[10px] font-bold text-slate-500 uppercase">
                      {apt.type}
                    </div>
                    <div className="flex gap-1">
                      {status === 'PROGRAMADA' && (
                        <>
                          <button onClick={() => onUpdateStatus(apt.id, 'COMPLETADA')} className="p-1 text-emerald-500 hover:bg-emerald-50 rounded" title="Completar">
                            <CheckCircle size={16} />
                          </button>
                          <button onClick={() => onUpdateStatus(apt.id, 'CANCELADA')} className="p-1 text-rose-500 hover:bg-rose-50 rounded" title="Cancelar">
                            <XCircle size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  <h5 className="font-bold text-slate-800 text-lg">{apt.patientName}</h5>
                  <p className="text-sm text-slate-500 mb-4 flex items-center gap-1">
                    <User size={14} /> {apt.ownerName}
                  </p>
                  <div className="flex items-center justify-between text-xs text-slate-600 font-medium">
                    <span className="flex items-center gap-1"><Calendar size={14} /> {apt.date}</span>
                    <span className="flex items-center gap-1"><Clock size={14} /> {apt.time}</span>
                  </div>
                  <button 
                    onClick={() => onViewPatient(apt.patientId)}
                    className="w-full mt-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-colors"
                  >
                    Ver Historia <ChevronRight size={14} />
                  </button>
                </div>
              ))}
              {appointments.filter(a => a.status === status).length === 0 && (
                <p className="text-center text-slate-400 py-8 text-sm italic">Sin citas en este estado</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-xl w-full">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Nueva Admisión</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-600">Seleccionar Paciente</label>
                <select 
                  className="w-full px-4 py-3 bg-slate-50 border rounded-xl"
                  required
                  value={newAppointment.patientId || ''}
                  onChange={e => setNewAppointment({...newAppointment, patientId: e.target.value})}
                >
                  <option value="">-- Seleccione un paciente registrado --</option>
                  {patients.map(p => (
                    <option key={p.patientId} value={p.patientId}>
                      {p.patientData.nombre} ({p.ownerData.nombreCompleto})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-600">Fecha</label>
                  <input 
                    type="date" 
                    required 
                    className="w-full px-4 py-3 bg-slate-50 border rounded-xl"
                    value={newAppointment.date}
                    onChange={e => setNewAppointment({...newAppointment, date: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-600">Hora</label>
                  <input 
                    type="time" 
                    required 
                    className="w-full px-4 py-3 bg-slate-50 border rounded-xl"
                    value={newAppointment.time}
                    onChange={e => setNewAppointment({...newAppointment, time: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-600">Tipo de Servicio</label>
                <select 
                  className="w-full px-4 py-3 bg-slate-50 border rounded-xl"
                  value={newAppointment.type}
                  onChange={e => setNewAppointment({...newAppointment, type: e.target.value as any})}
                >
                  <option value="CONSULTA">Consulta General</option>
                  <option value="CIRUGIA">Cirugía</option>
                  <option value="IMAGENOLOGIA">Imagenología</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-600">Observaciones</label>
                <textarea 
                  className="w-full px-4 py-3 bg-slate-50 border rounded-xl min-h-[80px]"
                  placeholder="Motivo de la cita u observaciones previas..."
                  value={newAppointment.notes}
                  onChange={e => setNewAppointment({...newAppointment, notes: e.target.value})}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 text-slate-600 font-bold"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-3 bg-cyan-600 text-white rounded-xl font-bold shadow-lg shadow-cyan-100"
                >
                  Programar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentManager;

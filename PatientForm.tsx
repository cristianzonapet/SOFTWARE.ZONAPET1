
import React, { useState } from 'react';
import { Save, ChevronLeft, Trash2, Printer, Plus } from 'lucide-react';
// @google/genai Guideline: MedicalRecord is an interface from types.ts
import { MedicalRecord } from '../types';
// @google/genai Guideline: DEFAULT_CLINIC_DATA is a constant from constants.tsx
import { DEFAULT_CLINIC_DATA } from '../constants';

interface PatientFormProps {
  initialData?: Partial<MedicalRecord>;
  onSave: (data: MedicalRecord) => void;
  onCancel: () => void;
  isViewOnly?: boolean;
}

const PatientForm: React.FC<PatientFormProps> = ({ initialData, onSave, onCancel, isViewOnly = false }) => {
  const [formData, setFormData] = useState<MedicalRecord>({
    id: initialData?.id || crypto.randomUUID(),
    patientId: initialData?.patientId || crypto.randomUUID(),
    createdAt: initialData?.createdAt || new Date().toISOString(),
    motivoConsulta: initialData?.motivoConsulta || '',
    clinicData: initialData?.clinicData || { ...DEFAULT_CLINIC_DATA },
    ownerData: initialData?.ownerData || {
      nombreCompleto: '',
      documentoIdentidad: '',
      telefonoPrincipal: '',
      telefonoAlterno: '',
      correoElectronico: '',
      direccion: '',
      autorizacionWhatsApp: true
    },
    patientData: initialData?.patientData || {
      id: crypto.randomUUID(),
      nombre: '',
      especie: 'Canino',
      raza: '',
      sexo: 'Macho',
      edad: '',
      fechaNacimiento: '',
      colorSenales: '',
      peso: '',
      microchip: ''
    },
    anamnesisActual: initialData?.anamnesisActual || {
      inicio: 'Agudo',
      evolucion: 'Estable',
      signosClinicos: '',
      tratamientosPrevios: false,
      cualesTratamientos: ''
    },
    anamnesisRemota: initialData?.anamnesisRemota || {
      enfermedadesPrevias: '',
      cirugias: '',
      alergias: '',
      estadoVacunal: 'Incompleto',
      desparasitacionInterna: false,
      desparasitacionExterna: false,
      fechaDesparasitacion: ''
    },
    manejoHabitat: initialData?.manejoHabitat || {
      alimentacion: 'Concentrado',
      marcaDieta: '',
      accesoExterior: false,
      contactoOtros: false,
      ambiente: 'Urbano'
    },
    examenClinico: initialData?.examenClinico || {
      temperatura: '',
      frecuenciaCardiaca: '',
      frecuenciaRespiratoria: '',
      mucosas: 'Rosadas',
      tiempoLlenadoCapilar: '',
      estadoHidratacion: ''
    },
    recetaMedica: initialData?.recetaMedica || '',
    procedimientoQuirurgico: initialData?.procedimientoQuirurgico || '',
    hospitalizacionNotes: initialData?.hospitalizacionNotes || '',
    imagenes: initialData?.imagenes || []
  });

  const handleChange = (section: keyof MedicalRecord, field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...(prev[section] as any),
        [field]: value
      }
    }));
  };

  const handleRootChange = (field: keyof MedicalRecord, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-2xl rounded-2xl overflow-hidden border border-slate-200">
      {/* Form Header */}
      <div className="bg-[#0A2647] p-6 text-white flex justify-between items-center sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={onCancel} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <ChevronLeft size={24} />
          </button>
          <div>
            <h3 className="text-xl font-bold">🐾 HISTORIA CLÍNICA INTEGRAL</h3>
            <p className="text-blue-300 text-sm">Formato Dinámico de Atención Veterinaria</p>
          </div>
        </div>
        <div className="flex gap-3">
          {!isViewOnly && (
            <button 
              onClick={() => onSave(formData)}
              className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg font-semibold transition-all"
            >
              <Save size={20} /> Guardar
            </button>
          )}
          {isViewOnly && (
            <button className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition-all">
              <Printer size={20} /> Exportar PDF
            </button>
          )}
        </div>
      </div>

      <div className="p-8 space-y-12 pb-24">
        {/* 1. Datos de la Clínica */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b-2 border-slate-100">
            <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold">1</span>
            <h4 className="font-bold text-slate-700 uppercase tracking-wide">Datos de la Clínica</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FormField label="Nombre Clínica" value={formData.clinicData.nombre} onChange={v => handleChange('clinicData', 'nombre', v)} disabled={isViewOnly} />
            <FormField label="Dirección" value={formData.clinicData.direccion} onChange={v => handleChange('clinicData', 'direccion', v)} disabled={isViewOnly} />
            <FormField label="Teléfono" value={formData.clinicData.telefono} onChange={v => handleChange('clinicData', 'telefono', v)} disabled={isViewOnly} />
            <FormField label="Email" value={formData.clinicData.email} onChange={v => handleChange('clinicData', 'email', v)} disabled={isViewOnly} />
            <FormField label="Ciudad / País" value={formData.clinicData.ciudadPais} onChange={v => handleChange('clinicData', 'ciudadPais', v)} disabled={isViewOnly} />
            <FormField label="Médico Responsable" value={formData.clinicData.veterinarioResponsable} onChange={v => handleChange('clinicData', 'veterinarioResponsable', v)} disabled={isViewOnly} />
          </div>
        </section>

        {/* 2. Datos del Propietario */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b-2 border-slate-100">
            <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold">2</span>
            <h4 className="font-bold text-slate-700 uppercase tracking-wide">Datos del Propietario / Tenedor</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label="Nombre Completo" value={formData.ownerData.nombreCompleto} onChange={v => handleChange('ownerData', 'nombreCompleto', v)} disabled={isViewOnly} />
            <FormField label="Documento de Identidad" value={formData.ownerData.documentoIdentidad} onChange={v => handleChange('ownerData', 'documentoIdentidad', v)} disabled={isViewOnly} />
            <FormField label="Teléfono Principal" value={formData.ownerData.telefonoPrincipal} onChange={v => handleChange('ownerData', 'telefonoPrincipal', v)} disabled={isViewOnly} />
            <FormField label="Teléfono Alterno" value={formData.ownerData.telefonoAlterno} onChange={v => handleChange('ownerData', 'telefonoAlterno', v)} disabled={isViewOnly} />
            <div className="md:col-span-2">
              <FormField label="Email" value={formData.ownerData.correoElectronico} onChange={v => handleChange('ownerData', 'correoElectronico', v)} disabled={isViewOnly} />
            </div>
            <div className="md:col-span-2">
              <FormField label="Dirección Residencia" value={formData.ownerData.direccion} onChange={v => handleChange('ownerData', 'direccion', v)} disabled={isViewOnly} />
            </div>
          </div>
        </section>

        {/* 3. Datos del Paciente */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b-2 border-slate-100">
            <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold">3</span>
            <h4 className="font-bold text-slate-700 uppercase tracking-wide">Datos del Paciente</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FormField label="Nombre" value={formData.patientData.nombre} onChange={v => handleChange('patientData', 'nombre', v)} disabled={isViewOnly} />
            <SelectField 
              label="Especie" 
              options={['Canino', 'Felino', 'Otro']} 
              value={formData.patientData.especie} 
              onChange={v => handleChange('patientData', 'especie', v)} 
              disabled={isViewOnly} 
            />
            <FormField label="Raza" value={formData.patientData.raza} onChange={v => handleChange('patientData', 'raza', v)} disabled={isViewOnly} />
            <SelectField 
              label="Sexo" 
              options={['Macho', 'Hembra', 'Esterilizado']} 
              value={formData.patientData.sexo} 
              onChange={v => handleChange('patientData', 'sexo', v)} 
              disabled={isViewOnly} 
            />
            <FormField label="Edad" value={formData.patientData.edad} onChange={v => handleChange('patientData', 'edad', v)} disabled={isViewOnly} />
            <FormField label="Fecha Nacimiento" type="date" value={formData.patientData.fechaNacimiento} onChange={v => handleChange('patientData', 'fechaNacimiento', v)} disabled={isViewOnly} />
            <FormField label="Peso (kg)" value={formData.patientData.peso} onChange={v => handleChange('patientData', 'peso', v)} disabled={isViewOnly} />
            <FormField label="Microchip / ID" value={formData.patientData.microchip} onChange={v => handleChange('patientData', 'microchip', v)} disabled={isViewOnly} />
            <FormField label="Color / Señales" value={formData.patientData.colorSenales} onChange={v => handleChange('patientData', 'colorSenales', v)} disabled={isViewOnly} />
          </div>
        </section>

        {/* 4. Motivo de Consulta */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b-2 border-slate-100">
            <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold">4</span>
            <h4 className="font-bold text-slate-700 uppercase tracking-wide">Motivo de Consulta</h4>
          </div>
          <textarea
            className="w-full p-4 border rounded-xl bg-slate-50 min-h-[120px] focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Describa el problema principal referido por el propietario..."
            value={formData.motivoConsulta}
            onChange={e => handleRootChange('motivoConsulta', e.target.value)}
            disabled={isViewOnly}
          />
        </section>

        {/* 5. Anamnesis */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b-2 border-slate-100">
            <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold">5</span>
            <h4 className="font-bold text-slate-700 uppercase tracking-wide">Anamnesis</h4>
          </div>
          
          <div className="bg-slate-50 p-6 rounded-2xl space-y-4">
            <h5 className="font-semibold text-slate-600 border-l-4 border-blue-500 pl-3">5.1 Anamnesis Actual</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SelectField label="Inicio" options={['Agudo', 'Crónico']} value={formData.anamnesisActual.inicio} onChange={v => handleChange('anamnesisActual', 'inicio', v)} disabled={isViewOnly} />
              <SelectField label="Evolución" options={['Progresiva', 'Intermitente', 'Estable']} value={formData.anamnesisActual.evolucion} onChange={v => handleChange('anamnesisActual', 'evolucion', v)} disabled={isViewOnly} />
              <div className="md:col-span-2">
                <FormField label="Signos Clínicos Observados" value={formData.anamnesisActual.signosClinicos} onChange={v => handleChange('anamnesisActual', 'signosClinicos', v)} disabled={isViewOnly} />
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl space-y-4">
            <h5 className="font-semibold text-slate-600 border-l-4 border-emerald-500 pl-3">5.2 Anamnesis Remota</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField label="Enfermedades Previas" value={formData.anamnesisRemota.enfermedadesPrevias} onChange={v => handleChange('anamnesisRemota', 'enfermedadesPrevias', v)} disabled={isViewOnly} />
              <FormField label="Cirugías" value={formData.anamnesisRemota.cirugias} onChange={v => handleChange('anamnesisRemota', 'cirugias', v)} disabled={isViewOnly} />
              <FormField label="Alergias Conocidas" value={formData.anamnesisRemota.alergias} onChange={v => handleChange('anamnesisRemota', 'alergias', v)} disabled={isViewOnly} />
              <SelectField label="Estado Vacunal" options={['Completo', 'Incompleto', 'No Vacunado']} value={formData.anamnesisRemota.estadoVacunal} onChange={v => handleChange('anamnesisRemota', 'estadoVacunal', v)} disabled={isViewOnly} />
              <FormField label="Fecha Última Desparasitación" type="date" value={formData.anamnesisRemota.fechaDesparasitacion} onChange={v => handleChange('anamnesisRemota', 'fechaDesparasitacion', v)} disabled={isViewOnly} />
            </div>
          </div>
        </section>

        {/* 6. Manejo y Hábitat */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b-2 border-slate-100">
            <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold">6</span>
            <h4 className="font-bold text-slate-700 uppercase tracking-wide">Manejo y Hábitat</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SelectField label="Alimentación" options={['Concentrado', 'Casera', 'Mixta']} value={formData.manejoHabitat.alimentacion} onChange={v => handleChange('manejoHabitat', 'alimentacion', v)} disabled={isViewOnly} />
            <FormField label="Marca / Dieta Especial" value={formData.manejoHabitat.marcaDieta} onChange={v => handleChange('manejoHabitat', 'marcaDieta', v)} disabled={isViewOnly} />
            <SelectField label="Ambiente" options={['Urbano', 'Rural']} value={formData.manejoHabitat.ambiente} onChange={v => handleChange('manejoHabitat', 'ambiente', v)} disabled={isViewOnly} />
          </div>
        </section>

        {/* 7. Examen Clínico */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b-2 border-slate-100">
            <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold">7</span>
            <h4 className="font-bold text-slate-700 uppercase tracking-wide">Examen Clínico General</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FormField label="Temperatura (°C)" value={formData.examenClinico.temperatura} onChange={v => handleChange('examenClinico', 'temperatura', v)} disabled={isViewOnly} />
            <FormField label="Frecuencia Cardíaca (lpm)" value={formData.examenClinico.frecuenciaCardiaca} onChange={v => handleChange('examenClinico', 'frecuenciaCardiaca', v)} disabled={isViewOnly} />
            <FormField label="Frecuencia Respiratoria (rpm)" value={formData.examenClinico.frecuenciaRespiratoria} onChange={v => handleChange('examenClinico', 'frecuenciaRespiratoria', v)} disabled={isViewOnly} />
            <SelectField label="Mucosas" options={['Rosadas', 'Pálidas', 'Ictéricas', 'Cianóticas']} value={formData.examenClinico.mucosas} onChange={v => handleChange('examenClinico', 'mucosas', v)} disabled={isViewOnly} />
            <FormField label="T. Llenado Capilar (seg)" value={formData.examenClinico.tiempoLlenadoCapilar} onChange={v => handleChange('examenClinico', 'tiempoLlenadoCapilar', v)} disabled={isViewOnly} />
            <FormField label="Estado Hidratación" value={formData.examenClinico.estadoHidratacion} onChange={v => handleChange('examenClinico', 'estadoHidratacion', v)} disabled={isViewOnly} />
          </div>
        </section>

        {/* 8. Receta Médica */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b-2 border-slate-100">
            <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold">8</span>
            <h4 className="font-bold text-slate-700 uppercase tracking-wide">Receta Médica y Plan Terapéutico</h4>
          </div>
          <textarea
            className="w-full p-4 border rounded-xl bg-slate-50 min-h-[150px] focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Escriba aquí los medicamentos, dosis y frecuencia..."
            value={formData.recetaMedica}
            onChange={e => handleRootChange('recetaMedica', e.target.value)}
            disabled={isViewOnly}
          />
        </section>
      </div>
    </div>
  );
};

// Internal components for better readability
const FormField = ({ label, value, onChange, type = "text", disabled = false }: any) => (
  <div className="space-y-1">
    <label className="text-xs font-bold text-slate-500 uppercase">{label}</label>
    <input 
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      disabled={disabled}
      className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all disabled:bg-slate-50 disabled:text-slate-500"
    />
  </div>
);

const SelectField = ({ label, options, value, onChange, disabled = false }: any) => (
  <div className="space-y-1">
    <label className="text-xs font-bold text-slate-500 uppercase">{label}</label>
    <select 
      value={value}
      onChange={e => onChange(e.target.value)}
      disabled={disabled}
      className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all disabled:bg-slate-50"
    >
      {options.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  </div>
);

export default PatientForm;


export interface ClinicData {
  nombre: string;
  direccion: string;
  telefono: string;
  email: string;
  ciudadPais: string;
  veterinarioResponsable: string;
  registroProfesional: string;
}

export interface OwnerData {
  nombreCompleto: string;
  documentoIdentidad: string;
  telefonoPrincipal: string;
  telefonoAlterno: string;
  correoElectronico: string;
  direccion: string;
  autorizacionWhatsApp: boolean;
}

export interface PatientData {
  id: string;
  nombre: string;
  especie: 'Canino' | 'Felino' | 'Otro';
  especieOtro?: string;
  raza: string;
  sexo: 'Macho' | 'Hembra' | 'Esterilizado';
  edad: string;
  fechaNacimiento: string;
  colorSenales: string;
  peso: string;
  microchip: string;
}

export interface AnamnesisActual {
  inicio: 'Agudo' | 'Crónico';
  evolucion: 'Progresiva' | 'Intermitente' | 'Estable';
  signosClinicos: string;
  tratamientosPrevios: boolean;
  cualesTratamientos: string;
}

export interface AnamnesisRemota {
  enfermedadesPrevias: string;
  cirugias: string;
  alergias: string;
  estadoVacunal: 'Completo' | 'Incompleto' | 'No Vacunado';
  desparasitacionInterna: boolean;
  desparasitacionExterna: boolean;
  fechaDesparasitacion: string;
}

export interface ManejoHabitat {
  alimentacion: 'Concentrado' | 'Casera' | 'Mixta';
  marcaDieta: string;
  accesoExterior: boolean;
  contactoOtros: boolean;
  ambiente: 'Urbano' | 'Rural';
}

export interface ExamenClinico {
  temperatura: string;
  frecuenciaCardiaca: string;
  frecuenciaRespiratoria: string;
  mucosas: 'Rosadas' | 'Pálidas' | 'Ictéricas' | 'Cianóticas';
  tiempoLlenadoCapilar: string;
  estadoHidratacion: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  createdAt: string;
  motivoConsulta: string;
  clinicData: ClinicData;
  ownerData: OwnerData;
  patientData: PatientData;
  anamnesisActual: AnamnesisActual;
  anamnesisRemota: AnamnesisRemota;
  manejoHabitat: ManejoHabitat;
  examenClinico: ExamenClinico;
  recetaMedica: string;
  procedimientoQuirurgico?: string;
  hospitalizacionNotes?: string;
  imagenes?: {
    type: 'Ecografía' | 'Rayos X';
    url: string;
    observaciones: string;
  }[];
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  ownerName: string;
  date: string;
  time: string;
  type: 'CONSULTA' | 'CIRUGIA' | 'IMAGENOLOGIA';
  status: 'PROGRAMADA' | 'COMPLETADA' | 'CANCELADA';
  notes: string;
}

export interface Medication {
  id: string;
  nombre: string;
  precio: number;
  especificaciones: string;
}

export interface ProductService {
  id: string;
  nombre: string;
  tipo: 'PRODUCTO' | 'SERVICIO';
  precio: number;
  descripcion: string;
}

export interface InvoiceItem {
  id: string;
  descripcion: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface Invoice {
  id: string;
  numeroFactura: string;
  fecha: string;
  cliente: OwnerData;
  items: InvoiceItem[];
  subtotal: number;
  iva: number;
  total: number;
  metodoPago: string;
}

export type Module = 'DASHBOARD' | 'ADMISION' | 'CONSULTA' | 'HOSPITALIZACION' | 'CIRUGIA' | 'MEDICAMENTOS' | 'IMAGENOLOGIA' | 'PRODUCTOS' | 'FACTURACION';

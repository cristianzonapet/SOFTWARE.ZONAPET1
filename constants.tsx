
import { ClinicData } from './types';

export const LOGO_URL = "https://raw.githubusercontent.com/StackBlitz/stackblitz-images/main/zona-pet-logo.png";
// Placeholder if real logo fails: "https://picsum.photos/200"

export const DEFAULT_CLINIC_DATA: ClinicData = {
  nombre: "ZONA PET CLÍNICA VETERINARIA",
  direccion: "Calle Principal #123",
  telefono: "555-0123",
  email: "contacto@zonapet.com",
  ciudadPais: "Bogotá, Colombia",
  veterinarioResponsable: "Dr. Carlos Pérez",
  registroProfesional: "VET-98765"
};

export const MODULE_COLORS = {
  CONSULTA: "bg-blue-600",
  HOSPITALIZACION: "bg-emerald-600",
  CIRUGIA: "bg-rose-600",
  MEDICAMENTOS: "bg-amber-500",
  IMAGENOLOGIA: "bg-purple-600"
};

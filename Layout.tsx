
import React from 'react';
import { 
  LogOut, 
  LayoutDashboard, 
  Stethoscope, 
  Bed, 
  Scissors, 
  Pill, 
  Image as ImageIcon, 
  Search, 
  User, 
  CalendarDays, 
  PawPrint,
  Package,
  Receipt
} from 'lucide-react';
import { Module } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeModule: Module;
  setActiveModule: (module: Module) => void;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeModule, setActiveModule, onLogout }) => {
  const menuItems = [
    { id: 'DASHBOARD', label: 'Inicio', icon: LayoutDashboard },
    { id: 'ADMISION', label: 'Admisión y Citas', icon: CalendarDays },
    { id: 'CONSULTA', label: 'Consulta', icon: Stethoscope },
    { id: 'HOSPITALIZACION', label: 'Hospitalización', icon: Bed },
    { id: 'CIRUGIA', label: 'Cirugía', icon: Scissors },
    { id: 'MEDICAMENTOS', label: 'Farmacia', icon: Pill },
    { id: 'IMAGENOLOGIA', label: 'Imagenología', icon: ImageIcon },
    { id: 'PRODUCTOS', label: 'Productos y Serv.', icon: Package },
    { id: 'FACTURACION', label: 'Facturación', icon: Receipt },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-[#0A2647] text-white flex flex-col flex-shrink-0 shadow-xl">
        <div className="p-6 flex flex-col items-center border-b border-blue-900/50">
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center mb-4 shadow-inner">
            <PawPrint size={48} className="text-blue-600" />
          </div>
          <h1 className="text-xl font-bold tracking-wider">ZONA PET</h1>
          <p className="text-xs text-blue-300 uppercase tracking-widest mt-1">Gestión Veterinaria</p>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveModule(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' 
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon size={18} />
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-blue-900/50">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-300 hover:text-rose-400 hover:bg-rose-950/20 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b flex items-center justify-between px-8 shadow-sm z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-slate-700">
              {menuItems.find(i => i.id === activeModule)?.label}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-slate-500 mr-4">
              <Search size={18} />
              <input 
                type="text" 
                placeholder="Buscar paciente..." 
                className="bg-slate-100 border-none rounded-full px-4 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none w-64"
              />
            </div>
            <div className="flex items-center gap-2 bg-slate-100 rounded-full pr-4 pl-1 py-1">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white">
                <User size={16} />
              </div>
              <span className="text-sm font-medium text-slate-700">Dr. Administrador</span>
            </div>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-8">
          {children}
        </section>
      </main>
    </div>
  );
};

export default Layout;

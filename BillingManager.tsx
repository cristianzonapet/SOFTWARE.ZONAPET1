
import React, { useState } from 'react';
import { OwnerData, ProductService, Medication, Invoice, InvoiceItem, MedicalRecord } from '../types';
// Fixed: Added missing icon imports from lucide-react
import { Plus, Trash2, Printer, Search, User, CreditCard, ChevronRight, PawPrint, Package, Pill, Receipt } from 'lucide-react';
import { DEFAULT_CLINIC_DATA } from '../constants';

interface BillingManagerProps {
  products: ProductService[];
  medications: Medication[];
  patients: MedicalRecord[];
  onSaveInvoice: (invoice: Invoice) => void;
}

const BillingManager: React.FC<BillingManagerProps> = ({ products, medications, patients, onSaveInvoice }) => {
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [items, setItems] = useState<InvoiceItem[]>([]);
  const [metodoPago, setMetodoPago] = useState('Efectivo');
  const [isFinalized, setIsFinalized] = useState(false);
  const [finalInvoice, setFinalInvoice] = useState<Invoice | null>(null);

  const selectedPatient = patients.find(p => p.patientId === selectedPatientId);

  const addItem = (id: string, descripcion: string, precio: number) => {
    const existing = items.find(i => i.id === id);
    if (existing) {
      setItems(items.map(i => i.id === id ? { ...i, cantidad: i.cantidad + 1, subtotal: (i.cantidad + 1) * i.precioUnitario } : i));
    } else {
      setItems([...items, { id, descripcion, cantidad: 1, precioUnitario: precio, subtotal: precio }]);
    }
  };

  const removeItem = (id: string) => {
    setItems(items.filter(i => i.id !== id));
  };

  const calculateTotals = () => {
    const subtotal = items.reduce((acc, curr) => acc + curr.subtotal, 0);
    const iva = subtotal * 0.19; // Colombian Standard VAT
    return { subtotal, iva, total: subtotal + iva };
  };

  const finalizeBilling = () => {
    if (!selectedPatient || items.length === 0) return;
    const { subtotal, iva, total } = calculateTotals();
    const invoice: Invoice = {
      id: crypto.randomUUID(),
      numeroFactura: `VET-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
      fecha: new Date().toLocaleString(),
      cliente: selectedPatient.ownerData,
      items,
      subtotal,
      iva,
      total,
      metodoPago
    };
    setFinalInvoice(invoice);
    setIsFinalized(true);
    onSaveInvoice(invoice);
  };

  if (isFinalized && finalInvoice) {
    return (
      <div className="max-w-4xl mx-auto bg-white shadow-2xl p-12 border rounded-xl" id="printable-invoice">
        {/* Header */}
        <div className="flex justify-between border-b pb-8 mb-8">
          <div className="flex gap-4 items-center">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white">
              <PawPrint size={32} />
            </div>
            <div>
              <h1 className="text-2xl font-black text-blue-900">{DEFAULT_CLINIC_DATA.nombre}</h1>
              <p className="text-xs text-slate-500">{DEFAULT_CLINIC_DATA.direccion} • {DEFAULT_CLINIC_DATA.telefono}</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest">Nit: 901.234.567-8 • Responsable de IVA</p>
            </div>
          </div>
          <div className="text-right">
            <h2 className="text-xl font-bold text-slate-700">FACTURA DE VENTA</h2>
            <p className="text-rose-600 font-black text-xl">{finalInvoice.numeroFactura}</p>
            <p className="text-sm text-slate-500">{finalInvoice.fecha}</p>
          </div>
        </div>

        {/* Client Info */}
        <div className="grid grid-cols-2 gap-8 mb-8 bg-slate-50 p-6 rounded-xl border border-slate-100">
          <div>
            <h3 className="text-[10px] font-black text-slate-400 uppercase mb-2">Cliente / Propietario</h3>
            <p className="font-bold text-slate-800">{finalInvoice.cliente.nombreCompleto}</p>
            <p className="text-sm text-slate-600">ID: {finalInvoice.cliente.documentoIdentidad}</p>
            <p className="text-sm text-slate-600">Tel: {finalInvoice.cliente.telefonoPrincipal}</p>
          </div>
          <div>
            <h3 className="text-[10px] font-black text-slate-400 uppercase mb-2">Información de Pago</h3>
            <p className="font-bold text-slate-800">Método: {finalInvoice.metodoPago}</p>
            <p className="text-sm text-slate-600">Estado: PAGADO</p>
          </div>
        </div>

        {/* Table */}
        <table className="w-full mb-8">
          <thead className="border-b-2 border-slate-200">
            <tr className="text-left text-xs text-slate-500 font-black uppercase">
              <th className="py-4">Descripción</th>
              <th className="py-4 text-center">Cant</th>
              <th className="py-4 text-right">Precio Unit.</th>
              <th className="py-4 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y text-slate-700">
            {finalInvoice.items.map((item, idx) => (
              <tr key={idx}>
                <td className="py-4 text-sm font-medium">{item.descripcion}</td>
                <td className="py-4 text-center text-sm">{item.cantidad}</td>
                <td className="py-4 text-right text-sm">${item.precioUnitario.toLocaleString()}</td>
                <td className="py-4 text-right text-sm font-bold">${item.subtotal.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="flex justify-end mb-12">
          <div className="w-64 space-y-2">
            <div className="flex justify-between text-slate-600">
              <span className="text-sm">Subtotal:</span>
              <span className="font-medium">${finalInvoice.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span className="text-sm">IVA (19%):</span>
              <span className="font-medium">${finalInvoice.iva.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-xl font-black text-blue-900 border-t pt-2">
              <span>TOTAL:</span>
              <span>${finalInvoice.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Legal Footer */}
        <div className="border-t pt-8 text-[9px] text-slate-400 space-y-2 italic text-center">
          <p>Resolución DIAN No. 187640000001 de 2024/01/01 habilitada desde VET-0001 hasta VET-9999.</p>
          <p>Esta factura de venta se asimila en todos sus efectos a una letra de cambio según el Art. 774 del Código de Comercio.</p>
          <p>Favor consignar a la cuenta de ahorros No. 123-45678-90 Banco de Bogotá.</p>
        </div>

        <div className="mt-8 flex gap-4 no-print justify-center">
          <button onClick={() => window.print()} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2">
            <Printer size={20} /> Imprimir Factura
          </button>
          <button onClick={() => setIsFinalized(false)} className="bg-slate-100 text-slate-600 px-8 py-3 rounded-xl font-bold">
            Nueva Factura
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Selection Panel */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <User size={20} className="text-blue-500" /> Seleccionar Cliente / Paciente
          </h3>
          <select 
            className="w-full p-3 bg-slate-50 border rounded-xl"
            value={selectedPatientId}
            onChange={e => setSelectedPatientId(e.target.value)}
          >
            <option value="">-- Buscar paciente --</option>
            {patients.map(p => (
              <option key={p.patientId} value={p.patientId}>{p.patientData.nombre} ({p.ownerData.nombreCompleto})</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-[400px] flex flex-col">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Package size={20} className="text-amber-500" /> Productos y Servicios
            </h3>
            <div className="flex-1 overflow-y-auto space-y-2 pr-2">
              {products.map(p => (
                <button 
                  key={p.id}
                  onClick={() => addItem(p.id, p.nombre, p.precio)}
                  className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-all group"
                >
                  <div className="text-left">
                    <p className="font-bold text-slate-700 group-hover:text-blue-600">{p.nombre}</p>
                    <p className="text-xs text-slate-400 uppercase">{p.tipo}</p>
                  </div>
                  <span className="font-bold text-emerald-600 text-sm">${p.precio.toLocaleString()}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-[400px] flex flex-col">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Pill size={20} className="text-rose-500" /> Farmacia
            </h3>
            <div className="flex-1 overflow-y-auto space-y-2 pr-2">
              {medications.map(m => (
                <button 
                  key={m.id}
                  onClick={() => addItem(m.id, m.nombre, m.precio)}
                  className="w-full flex items-center justify-between p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-all group"
                >
                  <p className="font-bold text-slate-700 group-hover:text-blue-600 text-left">{m.nombre}</p>
                  <span className="font-bold text-emerald-600 text-sm">${m.precio.toLocaleString()}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Panel */}
      <div className="bg-white p-8 rounded-2xl shadow-xl border-t-8 border-blue-600 flex flex-col">
        <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Receipt size={24} className="text-blue-600" /> Resumen de Cobro
        </h3>

        <div className="flex-1 overflow-y-auto mb-6 space-y-4">
          {items.map(item => (
            <div key={item.id} className="flex justify-between items-start group">
              <div>
                <p className="font-bold text-slate-700">{item.descripcion}</p>
                <p className="text-xs text-slate-400">{item.cantidad} x ${item.precioUnitario.toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800">${item.subtotal.toLocaleString()}</span>
                <button onClick={() => removeItem(item.id)} className="text-slate-300 hover:text-rose-500">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
          {items.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-slate-300 gap-2 opacity-50">
              <Plus size={48} />
              <p className="font-medium">Añada items a la cuenta</p>
            </div>
          )}
        </div>

        <div className="border-t-2 border-slate-50 pt-6 space-y-3">
          <div className="flex justify-between text-slate-500">
            <span>Subtotal</span>
            <span>${calculateTotals().subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-slate-500">
            <span>IVA (19%)</span>
            <span>${calculateTotals().iva.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-2xl font-black text-blue-900 pt-2">
            <span>TOTAL</span>
            <span>${calculateTotals().total.toLocaleString()}</span>
          </div>

          <div className="pt-6 space-y-3">
            <label className="text-xs font-bold text-slate-400 uppercase">Método de Pago</label>
            <div className="grid grid-cols-2 gap-2">
              {['Efectivo', 'Tarjeta', 'Transferencia'].map(m => (
                <button 
                  key={m}
                  onClick={() => setMetodoPago(m)}
                  className={`py-2 rounded-lg text-xs font-bold transition-all border ${metodoPago === m ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-500 border-slate-100 hover:border-blue-200'}`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <button 
            disabled={!selectedPatient || items.length === 0}
            onClick={finalizeBilling}
            className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-200 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl mt-6 shadow-lg shadow-emerald-100 flex items-center justify-center gap-2 transition-all"
          >
            Finalizar y Generar Factura <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BillingManager;

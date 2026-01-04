
import React, { useState } from 'react';
import { ProductService } from '../types';
import { Plus, Search, Trash2, Edit2, Package, Activity } from 'lucide-react';

interface ProductManagerProps {
  items: ProductService[];
  onAddItem: (item: ProductService) => void;
  onDeleteItem: (id: string) => void;
}

const ProductManager: React.FC<ProductManagerProps> = ({ items, onAddItem, onDeleteItem }) => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState<Partial<ProductService>>({
    tipo: 'PRODUCTO',
    nombre: '',
    precio: 0,
    descripcion: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddItem({
      ...formData,
      id: crypto.randomUUID()
    } as ProductService);
    setShowModal(false);
    setFormData({ tipo: 'PRODUCTO', nombre: '', precio: 0, descripcion: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-slate-800">Catálogo de Productos y Servicios</h3>
          <p className="text-slate-500">Gestione los items para facturación y venta</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2 px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-100 transition-all"
        >
          <Plus size={20} /> Nuevo Item
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold">
            <tr>
              <th className="px-6 py-4">Tipo</th>
              <th className="px-6 py-4">Nombre</th>
              <th className="px-6 py-4">Descripción</th>
              <th className="px-6 py-4">Precio</th>
              <th className="px-6 py-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y text-slate-600">
            {items.map(item => (
              <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-bold ${item.tipo === 'PRODUCTO' ? 'bg-amber-100 text-amber-700' : 'bg-purple-100 text-purple-700'}`}>
                    {item.tipo === 'PRODUCTO' ? <Package size={12}/> : <Activity size={12}/>}
                    {item.tipo}
                  </span>
                </td>
                <td className="px-6 py-4 font-bold text-slate-700">{item.nombre}</td>
                <td className="px-6 py-4 text-sm">{item.descripcion}</td>
                <td className="px-6 py-4 font-bold text-emerald-600">${item.precio.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-2">
                    <button onClick={() => onDeleteItem(item.id)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-400">No hay productos o servicios registrados.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Nuevo Item del Catálogo</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-600">Tipo de Item</label>
                <div className="flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, tipo: 'PRODUCTO'})}
                    className={`flex-1 py-3 rounded-xl font-bold border-2 transition-all ${formData.tipo === 'PRODUCTO' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-100 text-slate-400'}`}
                  >
                    Producto
                  </button>
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, tipo: 'SERVICIO'})}
                    className={`flex-1 py-3 rounded-xl font-bold border-2 transition-all ${formData.tipo === 'SERVICIO' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-slate-100 text-slate-400'}`}
                  >
                    Servicio
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-600">Nombre</label>
                <input 
                  required
                  className="w-full px-4 py-2 bg-slate-50 border rounded-xl"
                  value={formData.nombre}
                  onChange={e => setFormData({...formData, nombre: e.target.value})}
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-600">Precio</label>
                <input 
                  type="number"
                  required
                  className="w-full px-4 py-2 bg-slate-50 border rounded-xl"
                  value={formData.precio}
                  onChange={e => setFormData({...formData, precio: parseFloat(e.target.value)})}
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-600">Descripción</label>
                <textarea 
                  className="w-full px-4 py-2 bg-slate-50 border rounded-xl min-h-[80px]"
                  value={formData.descripcion}
                  onChange={e => setFormData({...formData, descripcion: e.target.value})}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 text-slate-600 font-bold">Cancelar</button>
                <button type="submit" className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold">Guardar Item</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManager;

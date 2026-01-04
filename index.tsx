
/* Fix: Added export {} to make this file an external module, allowing global scope augmentation */
export {};

// Tipado y Declaraciones Globales para el entorno de ejecución
declare global {
    interface Window {
        navigate: (module: string) => void;
        logout: () => void;
        login: (e: any) => void;
        saveItem: (e: any) => void;
        deleteItem: (type: string, id: string) => void;
        addToBill: (type: string, id: string) => void;
        removeFromBill: (idx: number) => void;
        finalizeBilling: () => void;
        showModal: (type: string) => void;
        closeModal: (id: string) => void;
        printInvoice: () => void;
    }
}

declare const lucide: any;

// Datos Constantes de la Clínica (Colombia)
const CLINIC_INFO = {
    name: "ZONA PET VETERINARIA",
    nit: "901.456.789-0",
    address: "Calle 100 #15-30, Bogotá, Colombia",
    phone: "(601) 456 7890",
    resolution: "Res. DIAN No. 18760000001 de 2024/01/01 (VET-0001 a VET-9999)"
};

// Estado Global del Sistema
let state = {
    isAuthenticated: false,
    activeModule: 'DASHBOARD',
    patients: [] as any[],
    products: [] as any[], // Catálogo de Productos y Servicios
    medications: [] as any[], // Farmacia
    invoices: [] as any[],
    appointments: [] as any[],
    currentBill: [] as any[],
    selectedPatientId: ''
};

// Persistencia
const loadStorage = () => {
    const data = localStorage.getItem('zonapet_v5_store');
    if (data) state = { ...state, ...JSON.parse(data) };
};

const updateStorage = () => {
    localStorage.setItem('zonapet_v5_store', JSON.stringify(state));
};

// Iconografía Predefinida
const UI_ICONS = {
    dashboard: '<i data-lucide="layout-dashboard" class="w-5 h-5"></i>',
    admission: '<i data-lucide="calendar-days" class="w-5 h-5"></i>',
    consultation: '<i data-lucide="stethoscope" class="w-5 h-5"></i>',
    hospital: '<i data-lucide="bed" class="w-5 h-5"></i>',
    surgery: '<i data-lucide="scissors" class="w-5 h-5"></i>',
    pharmacy: '<i data-lucide="pill" class="w-5 h-5"></i>',
    imaging: '<i data-lucide="image" class="w-5 h-5"></i>',
    products: '<i data-lucide="package" class="w-5 h-5"></i>',
    billing: '<i data-lucide="receipt" class="w-5 h-5"></i>',
    paw: '<i data-lucide="paw-print" class="w-10 h-10 text-blue-600"></i>',
    plus: '<i data-lucide="plus" class="w-4 h-4"></i>',
    trash: '<i data-lucide="trash-2" class="w-4 h-4"></i>'
};

// Renderizado de Componentes
const renderSidebar = () => {
    const menu = [
        { id: 'DASHBOARD', label: 'Inicio', icon: UI_ICONS.dashboard },
        { id: 'ADMISION', label: 'Citas', icon: UI_ICONS.admission },
        { id: 'CONSULTA', label: 'Historias Clínicas', icon: UI_ICONS.consultation },
        { id: 'HOSPITALIZACION', label: 'Hospitalización', icon: UI_ICONS.hospital },
        { id: 'CIRUGIA', label: 'Cirugía', icon: UI_ICONS.surgery },
        { id: 'PHARMACY', label: 'Farmacia', icon: UI_ICONS.pharmacy },
        { id: 'IMAGEN', label: 'Imagenología', icon: UI_ICONS.imaging },
        { id: 'PRODUCTOS', label: 'Productos y Serv.', icon: UI_ICONS.products },
        { id: 'FACTURACION', label: 'Facturación', icon: UI_ICONS.billing }
    ];

    return `
        <aside class="w-64 bg-[#0A2647] text-white flex flex-col h-full shadow-2xl no-print">
            <div class="p-8 flex flex-col items-center border-b border-blue-900/50">
                <div class="w-20 h-20 rounded-full bg-white flex items-center justify-center mb-4 shadow-xl">
                    ${UI_ICONS.paw}
                </div>
                <h1 class="text-xl font-extrabold tracking-tighter">ZONA PET</h1>
                <p class="text-[9px] text-blue-400 uppercase tracking-widest mt-1 font-bold">Clinical System</p>
            </div>
            <nav class="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
                ${menu.map(item => `
                    <button onclick="navigate('${item.id}')" class="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${state.activeModule === item.id ? 'sidebar-active' : 'text-slate-400 hover:bg-white/5 hover:text-white'}">
                        ${item.icon}
                        <span class="font-semibold text-sm">${item.label}</span>
                    </button>
                `).join('')}
            </nav>
            <div class="p-4 border-t border-blue-900/50">
                <button onclick="logout()" class="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-rose-400 rounded-xl transition-colors">
                    <i data-lucide="log-out" class="w-5 h-5"></i>
                    <span class="font-bold text-sm">Cerrar Sesión</span>
                </button>
            </div>
        </aside>
    `;
};

// Lógica de Vistas
const renderView = () => {
    switch (state.activeModule) {
        case 'DASHBOARD': return `
            <div class="space-y-8 animate-in fade-in duration-500">
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    ${statsCard("Pacientes", state.patients.length, "bg-blue-500", "stethoscope")}
                    ${statsCard("Citas Hoy", state.appointments.length, "bg-cyan-500", "calendar-days")}
                    ${statsCard("Ventas", state.invoices.length, "bg-emerald-500", "receipt")}
                    ${statsCard("Farmacia", state.medications.length, "bg-amber-500", "pill")}
                </div>
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                        <h3 class="font-bold text-slate-800 mb-6 flex items-center gap-2"><i data-lucide="activity" class="text-blue-500"></i> Actividad Reciente</h3>
                        <div class="space-y-4">
                            ${state.patients.slice(-4).map(p => `
                                <div class="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                                    <div class="flex items-center gap-3">
                                        <div class="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">${p.name[0]}</div>
                                        <div><p class="font-bold text-sm text-slate-700">${p.name}</p><p class="text-xs text-slate-400">${p.owner}</p></div>
                                    </div>
                                    <span class="text-[10px] font-bold text-slate-400">${p.date}</span>
                                </div>
                            `).join('') || '<p class="text-slate-300 text-center py-10 italic">No hay registros</p>'}
                        </div>
                    </div>
                    <div class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                        <h3 class="font-bold text-slate-800 mb-6 flex items-center gap-2"><i data-lucide="clock" class="text-cyan-500"></i> Agenda del Día</h3>
                        <div class="space-y-3">
                            ${state.appointments.slice(0, 4).map(a => `
                                <div class="p-4 border-l-4 border-cyan-500 bg-cyan-50/30 rounded-r-2xl flex justify-between items-center">
                                    <div><p class="font-bold text-slate-700">${a.patient}</p><p class="text-xs text-slate-500">${a.time} - ${a.reason}</p></div>
                                    <span class="bg-white px-2 py-1 rounded-lg text-[10px] font-black text-cyan-700 shadow-sm">PENDIENTE</span>
                                </div>
                            `).join('') || '<p class="text-slate-300 text-center py-10 italic">Agenda vacía</p>'}
                        </div>
                    </div>
                </div>
            </div>
        `;

        case 'PRODUCTOS': return renderCatalog('PRODUCTO', state.products, 'Productos y Servicios');
        case 'PHARMACY': return renderCatalog('MEDICAMENTO', state.medications, 'Inventario de Farmacia');

        case 'FACTURACION': return `
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
                <div class="lg:col-span-2 space-y-6 overflow-y-auto pr-2 custom-scrollbar">
                    <div class="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                        <h4 class="font-bold text-slate-800 mb-4 flex items-center gap-2"><i data-lucide="user" class="w-4 h-4 text-blue-500"></i> Datos del Cliente</h4>
                        <select id="bill-patient" class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-medium">
                            <option value="">-- Seleccionar Paciente Registrado --</option>
                            ${state.patients.map(p => `<option value="${p.id}">${p.name} (Prop: ${p.owner})</option>`).join('')}
                        </select>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col h-[400px]">
                            <h4 class="font-bold text-slate-800 mb-4 flex items-center gap-2"><i data-lucide="package" class="text-amber-500"></i> Catálogo</h4>
                            <div class="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
                                ${state.products.map(p => `
                                    <button onclick="addToBill('product', '${p.id}')" class="w-full flex justify-between items-center p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-all group">
                                        <div class="text-left"><p class="font-bold text-sm group-hover:text-blue-600">${p.name}</p><p class="text-[9px] text-slate-400 uppercase">${p.type}</p></div>
                                        <span class="font-black text-emerald-600 text-xs">$${p.price.toLocaleString()}</span>
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                        <div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col h-[400px]">
                            <h4 class="font-bold text-slate-800 mb-4 flex items-center gap-2"><i data-lucide="pill" class="text-rose-500"></i> Farmacia</h4>
                            <div class="flex-1 overflow-y-auto space-y-2 custom-scrollbar">
                                ${state.medications.map(m => `
                                    <button onclick="addToBill('med', '${m.id}')" class="w-full flex justify-between items-center p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-all group">
                                        <div class="text-left"><p class="font-bold text-sm group-hover:text-blue-600">${m.name}</p><p class="text-[9px] text-slate-400 uppercase">Farmacia</p></div>
                                        <span class="font-black text-emerald-600 text-xs">$${m.price.toLocaleString()}</span>
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
                <div class="bg-[#0A2647] text-white p-8 rounded-[40px] shadow-2xl flex flex-col">
                    <h4 class="text-xl font-black mb-8 flex items-center gap-3"><i data-lucide="shopping-cart"></i> Cuenta de Cobro</h4>
                    <div class="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar mb-6">
                        ${state.currentBill.map((item, idx) => `
                            <div class="flex justify-between items-start border-b border-blue-900 pb-3">
                                <div><p class="text-sm font-bold">${item.name}</p><p class="text-[10px] text-blue-300">Cant: ${item.qty} x $${item.price.toLocaleString()}</p></div>
                                <div class="flex items-center gap-2">
                                    <span class="font-black text-sm">$${(item.price * item.qty).toLocaleString()}</span>
                                    <button onclick="removeFromBill(${idx})" class="text-rose-400 hover:text-rose-600 transition-colors">${UI_ICONS.trash}</button>
                                </div>
                            </div>
                        `).join('')}
                        ${state.currentBill.length === 0 ? '<div class="flex flex-col items-center justify-center h-full opacity-20"><i data-lucide="plus-circle" class="w-16 h-16 mb-2"></i><p class="font-bold">Añada items</p></div>' : ''}
                    </div>
                    <div class="border-t border-blue-900 pt-6 space-y-3">
                        <div class="flex justify-between text-blue-300 text-sm"><span>Subtotal:</span><span class="font-bold">$${calculateTotals().sub.toLocaleString()}</span></div>
                        <div class="flex justify-between text-blue-300 text-sm"><span>IVA (19%):</span><span class="font-bold">$${calculateTotals().iva.toLocaleString()}</span></div>
                        <div class="flex justify-between text-3xl font-black pt-2"><span>TOTAL</span><span>$${calculateTotals().total.toLocaleString()}</span></div>
                        <div class="pt-6 space-y-4">
                            <select id="bill-method" class="w-full p-4 bg-blue-900 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-400 font-bold text-sm">
                                <option value="Efectivo">Efectivo</option>
                                <option value="Tarjeta">Tarjeta Bancaria</option>
                                <option value="Transferencia">Transferencia Electrónica</option>
                            </select>
                            <button onclick="finalizeBilling()" class="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black py-4 rounded-2xl shadow-lg transition-all transform active:scale-95 flex items-center justify-center gap-2">
                                <i data-lucide="check-circle" class="w-5 h-5"></i> GENERAR FACTURA LEGAL
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        default: return `
            <div class="flex flex-col items-center justify-center h-full text-slate-300 opacity-50">
                <i data-lucide="construction" class="w-24 h-24 mb-6"></i>
                <h3 class="text-3xl font-black uppercase">Módulo en Desarrollo</h3>
                <p class="font-bold">Este apartado de ${state.activeModule} se habilitará próximamente.</p>
            </div>
        `;
    }
};

const statsCard = (label: string, val: number, color: string, icon: string) => `
    <div class="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-6 transform transition-hover hover:scale-105">
        <div class="w-14 h-14 ${color} rounded-2xl flex items-center justify-center text-white shadow-lg shadow-slate-100">
            <i data-lucide="${icon}" class="w-7 h-7"></i>
        </div>
        <div><p class="text-xs font-bold text-slate-400 uppercase tracking-widest">${label}</p><p class="text-3xl font-black text-slate-800">${val}</p></div>
    </div>
`;

const renderCatalog = (type: string, items: any[], title: string) => `
    <div class="space-y-6">
        <div class="flex justify-between items-center">
            <div><h3 class="text-2xl font-black text-slate-800">${title}</h3><p class="text-sm text-slate-400 font-medium">Gestión y control de inventario</p></div>
            <button onclick="showModal('${type}')" class="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-blue-200 flex items-center gap-2 transition-all hover:bg-blue-700">
                ${UI_ICONS.plus} Nuevo Item
            </button>
        </div>
        <div class="bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden">
            <table class="w-full text-left">
                <thead class="bg-slate-50 text-slate-400 text-[10px] uppercase font-black tracking-widest">
                    <tr><th class="px-8 py-5">Item / Descripción</th><th class="px-8 py-5">Tipo</th><th class="px-8 py-5 text-right">Precio de Venta</th><th class="px-8 py-5 text-center">Acciones</th></tr>
                </thead>
                <tbody class="divide-y divide-slate-50 text-slate-600">
                    ${items.map(i => `
                        <tr class="hover:bg-slate-50/50 transition-colors">
                            <td class="px-8 py-5 font-bold text-slate-800">${i.name}</td>
                            <td class="px-8 py-5"><span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-[10px] font-black uppercase">${i.type || 'N/A'}</span></td>
                            <td class="px-8 py-5 text-right font-black text-emerald-600">$${i.price.toLocaleString()}</td>
                            <td class="px-8 py-5 flex justify-center gap-3">
                                <button onclick="deleteItem('${type}', '${i.id}')" class="text-rose-400 hover:text-rose-600 p-2 hover:bg-rose-50 rounded-xl transition-all">${UI_ICONS.trash}</button>
                            </td>
                        </tr>
                    `).join('') || '<tr><td colspan="4" class="py-20 text-center text-slate-300 italic">No hay registros en el catálogo</td></tr>'}
                </tbody>
            </table>
        </div>
    </div>
`;

// Lógica de Negocio (Funciones de Ventana)
/* Fix: Correctly assigning functions to the window object as defined in the global augmentation */
window.navigate = (module) => { state.activeModule = module; render(); };
window.logout = () => { state.isAuthenticated = false; render(); };
window.login = (e) => { e.preventDefault(); state.isAuthenticated = true; render(); };

window.showModal = (type) => {
    const html = `
        <div id="modal-container" class="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
            <div class="bg-white rounded-[40px] shadow-2xl p-10 max-w-lg w-full animate-in zoom-in duration-300">
                <h3 class="text-3xl font-black mb-8 text-slate-800">Crear ${type}</h3>
                <form onsubmit="saveItem(event)" class="space-y-6">
                    <input type="hidden" id="item-type" value="${type}">
                    <div><label class="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Nombre del Item</label><input id="item-name" required class="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-bold"></div>
                    <div class="grid grid-cols-2 gap-4">
                        <div><label class="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Categoría</label><select id="item-cat" class="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold outline-none"><option>Producto</option><option>Servicio</option><option>Cirugía</option></select></div>
                        <div><label class="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Precio ($)</label><input id="item-price" type="number" required class="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-blue-500"></div>
                    </div>
                    <div class="flex gap-4 pt-6">
                        <button type="button" onclick="closeModal('modal-container')" class="flex-1 py-4 font-black text-slate-400 hover:text-slate-600">CANCELAR</button>
                        <button type="submit" class="flex-1 bg-blue-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all transform active:scale-95">GUARDAR REGISTRO</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
    lucide.createIcons();
};

window.closeModal = (id) => { const el = document.getElementById(id); if (el) el.remove(); };

window.saveItem = (e) => {
    e.preventDefault();
    const type = (document.getElementById('item-type') as HTMLInputElement).value;
    const item = {
        id: Date.now().toString(),
        name: (document.getElementById('item-name') as HTMLInputElement).value,
        type: (document.getElementById('item-cat') as HTMLSelectElement).value,
        price: parseFloat((document.getElementById('item-price') as HTMLInputElement).value)
    };
    if (type === 'PRODUCTO') state.products.push(item);
    else state.medications.push(item);
    updateStorage();
    window.closeModal('modal-container');
    render();
};

window.deleteItem = (type, id) => {
    if (type === 'PRODUCTO') state.products = state.products.filter(x => x.id !== id);
    else state.medications = state.medications.filter(x => x.id !== id);
    updateStorage();
    render();
};

window.addToBill = (type, id) => {
    const item = (type === 'product' ? state.products : state.medications).find(x => x.id === id);
    if (!item) return;
    const existing = state.currentBill.find(x => x.id === id);
    if (existing) existing.qty++;
    else state.currentBill.push({ ...item, qty: 1 });
    render();
};

window.removeFromBill = (idx) => {
    state.currentBill.splice(idx, 1);
    render();
};

const calculateTotals = () => {
    const sub = state.currentBill.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);
    const iva = sub * 0.19;
    return { sub, iva, total: sub + iva };
};

window.finalizeBilling = () => {
    const patientId = (document.getElementById('bill-patient') as HTMLSelectElement).value;
    const method = (document.getElementById('bill-method') as HTMLSelectElement).value;
    const patient = state.patients.find(p => p.id === patientId);
    if (!patient || state.currentBill.length === 0) return alert("Por favor seleccione un paciente e items para facturar.");

    const totals = calculateTotals();
    const inv = {
        id: `VET-${Math.floor(1000 + Math.random() * 9000)}`,
        client: patient.owner,
        total: totals.total,
        date: new Date().toLocaleString(),
        items: [...state.currentBill],
        method
    };
    state.invoices.push(inv);
    state.currentBill = [];
    updateStorage();
    renderInvoiceLayout(inv);
};

const renderInvoiceLayout = (inv: any) => {
    const totals = { sub: inv.total / 1.19, iva: inv.total - (inv.total / 1.19) };
    const html = `
        <div id="invoice-overlay" class="fixed inset-0 bg-white z-[200] overflow-y-auto p-8 md:p-20">
            <div class="max-w-3xl mx-auto border-2 border-slate-100 p-12 rounded-[40px] shadow-2xl relative">
                <button onclick="closeModal('invoice-overlay')" class="absolute top-8 right-8 p-3 bg-slate-100 hover:bg-rose-100 text-slate-500 hover:text-rose-600 rounded-full transition-all no-print">
                    <i data-lucide="x" class="w-6 h-6"></i>
                </button>
                <div class="flex justify-between items-start border-b-4 border-blue-600 pb-10 mb-10">
                    <div class="flex items-center gap-6">
                        <div class="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-xl">${UI_ICONS.paw}</div>
                        <div>
                            <h1 class="text-3xl font-black text-blue-900">${CLINIC_INFO.name}</h1>
                            <p class="text-xs text-slate-500 font-bold">NIT: ${CLINIC_INFO.nit}</p>
                            <p class="text-[10px] text-slate-400 font-medium">${CLINIC_INFO.address}</p>
                            <p class="text-[10px] text-slate-400 font-medium">TEL: ${CLINIC_INFO.phone}</p>
                        </div>
                    </div>
                    <div class="text-right">
                        <h2 class="text-xl font-black text-slate-700 uppercase tracking-widest">Factura de Venta</h2>
                        <p class="text-3xl font-black text-rose-600 mt-2">${inv.id}</p>
                        <p class="text-xs font-bold text-slate-400 mt-1">${inv.date}</p>
                    </div>
                </div>
                <div class="grid grid-cols-2 gap-10 mb-10 bg-slate-50 p-8 rounded-3xl border border-slate-100">
                    <div>
                        <h4 class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Cliente Propietario</h4>
                        <p class="text-lg font-black text-slate-800">${inv.client}</p>
                    </div>
                    <div>
                        <h4 class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Método de Pago</h4>
                        <p class="text-lg font-black text-slate-800">${inv.method}</p>
                    </div>
                </div>
                <table class="w-full mb-12">
                    <thead class="border-b-2 border-slate-200">
                        <tr class="text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            <th class="py-4">Descripción del Servicio/Producto</th>
                            <th class="py-4 text-center">Cant</th>
                            <th class="py-4 text-right">Total</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                        ${inv.items.map((i: any) => `
                            <tr>
                                <td class="py-5 font-bold text-slate-700">${i.name}</td>
                                <td class="py-5 text-center font-bold text-slate-500">${i.qty}</td>
                                <td class="py-5 text-right font-black text-slate-800">$${(i.price * i.qty).toLocaleString()}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                <div class="flex justify-end mb-16">
                    <div class="w-72 space-y-3">
                        <div class="flex justify-between text-slate-500 font-bold"><span>Subtotal:</span><span>$${totals.sub.toLocaleString()}</span></div>
                        <div class="flex justify-between text-slate-500 font-bold"><span>IVA (19%):</span><span>$${totals.iva.toLocaleString()}</span></div>
                        <div class="flex justify-between text-4xl font-black text-blue-900 border-t-2 border-slate-100 pt-4"><span>TOTAL:</span><span>$${inv.total.toLocaleString()}</span></div>
                    </div>
                </div>
                <div class="border-t pt-8 text-[9px] text-slate-400 text-center italic space-y-2">
                    <p>${CLINIC_INFO.resolution}</p>
                    <p>Esta factura de venta se asimila en todos sus efectos a una letra de cambio según el Art. 774 del Código de Comercio.</p>
                </div>
                <div class="mt-12 no-print flex justify-center gap-6">
                    <button onclick="window.print()" class="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black shadow-xl shadow-blue-200 flex items-center gap-2 hover:bg-blue-700 transition-all">
                        <i data-lucide="printer"></i> IMPRIMIR FACTURA
                    </button>
                    <button onclick="closeModal('invoice-overlay')" class="bg-slate-100 text-slate-600 px-10 py-4 rounded-2xl font-black hover:bg-slate-200 transition-all">
                        SALIR
                    </button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
    lucide.createIcons();
};

// Orquestador Principal
const render = () => {
    const root = document.getElementById('root');
    if (!root) return;

    if (!state.isAuthenticated) {
        root.innerHTML = `
            <div class="min-h-screen bg-[#0A2647] flex items-center justify-center p-4">
                <div class="bg-white rounded-[60px] shadow-2xl overflow-hidden flex flex-col md:flex-row max-w-5xl w-full animate-in fade-in zoom-in duration-500">
                    <div class="bg-blue-600 p-16 text-white flex flex-col items-center justify-center md:w-1/2">
                        <div class="w-32 h-32 rounded-full bg-white flex items-center justify-center mb-10 shadow-2xl">
                            <i data-lucide="paw-print" class="w-16 h-16 text-blue-600"></i>
                        </div>
                        <h1 class="text-5xl font-black mb-4 tracking-tighter">ZONA PET</h1>
                        <p class="text-blue-100 text-center text-lg font-medium opacity-80">Software Veterinario Profesional de Alta Precisión</p>
                    </div>
                    <div class="p-20 md:w-1/2">
                        <h2 class="text-4xl font-black text-slate-800 mb-10">Bienvenido</h2>
                        <form onsubmit="login(event)" class="space-y-8">
                            <div class="space-y-3">
                                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Usuario de Acceso</label>
                                <input required class="w-full p-5 bg-slate-50 border border-slate-100 rounded-3xl focus:ring-4 focus:ring-blue-100 outline-none font-bold transition-all" placeholder="admin@zonapet.com">
                            </div>
                            <div class="space-y-3">
                                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Contraseña</label>
                                <input type="password" required class="w-full p-5 bg-slate-50 border border-slate-100 rounded-3xl focus:ring-4 focus:ring-blue-100 outline-none font-bold transition-all" placeholder="••••••••">
                            </div>
                            <button class="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-3xl transition-all shadow-2xl shadow-blue-200 transform active:scale-95 text-lg">
                                INICIAR SESIÓN
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    root.innerHTML = `
        <div class="flex h-screen overflow-hidden">
            ${renderSidebar()}
            <main class="flex-1 flex flex-col overflow-hidden">
                <header class="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-10 shadow-sm z-10 no-print">
                    <div class="flex items-center gap-4">
                        <div class="w-1 h-8 bg-blue-600 rounded-full"></div>
                        <h2 class="text-xl font-black text-slate-800 uppercase tracking-tight">${state.activeModule}</h2>
                    </div>
                    <div class="flex items-center gap-8">
                        <div class="flex items-center gap-4 bg-slate-100 px-6 py-2 rounded-2xl">
                            <div class="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white"><i data-lucide="user" class="w-4 h-4"></i></div>
                            <span class="text-sm font-black text-slate-700">Administrador</span>
                        </div>
                    </div>
                </header>
                <section class="flex-1 overflow-y-auto p-12 custom-scrollbar no-print">
                    ${renderView()}
                </section>
            </main>
        </div>
    `;
    lucide.createIcons();
};

// Inicialización de Datos
document.addEventListener('DOMContentLoaded', () => {
    loadStorage();
    if (state.products.length === 0) {
        state.products = [
            { id: '1', name: 'Consulta General', type: 'Servicio', price: 80000 },
            { id: '2', name: 'Cirugía Esterilización', type: 'Cirugía', price: 350000 },
            { id: '3', name: 'Vacuna Antirrábica', type: 'Producto', price: 45000 }
        ];
    }
    if (state.patients.length === 0) {
        state.patients = [
            { id: 'p1', name: 'Max', owner: 'Carlos Rodríguez', date: '2024-05-20' },
            { id: 'p2', name: 'Bella', owner: 'Marta Lucía', date: '2024-05-21' }
        ];
    }
    render();
});

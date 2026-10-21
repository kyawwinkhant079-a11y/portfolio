import { salesHistory } from './storage.js';

export function renderSalesTable() {
    const tbody = document.getElementById('sales-table-body');
    if(!tbody) return;
    tbody.innerHTML = salesHistory.map(s => `
        <tr class="hover:bg-dark-800/40 transition-colors">
            <td class="p-4 font-mono text-indigo-400 font-semibold">${s.id}</td>
            <td class="p-4 text-slate-300 text-xs">${s.date}</td>
            <td class="p-4 text-slate-300">${s.items.reduce((sum, i) => sum + i.qty, 0)} items</td>
            <td class="p-4 font-bold text-white">${s.total.toLocaleString()} Ks</td>
            <td class="p-4"><span class="bg-emerald-500/10 text-emerald-400 text-xs px-2.5 py-1 rounded-lg">${s.method}</span></td>
            <td class="p-4 text-right">
                <button onclick="window.viewInvoiceDetail('${s.id}')" class="text-indigo-400 hover:text-indigo-300 text-xs bg-indigo-500/10 px-3 py-1.5 rounded-lg transition-colors">ကြည့်ရန်</button>
            </td>
        </tr>
    `).join('');
}

window.viewInvoiceDetail = function(id) {
    const inv = salesHistory.find(s => s.id === id);
    if(!inv) return;

    document.getElementById('inv-detail-title').innerText = `Invoice: ${inv.id}`;
    document.getElementById('inv-detail-content').innerHTML = `
        <div class="space-y-3 text-xs">
            <p class="text-slate-400">ရက်စွဲ: <span class="text-white">${inv.date}</span></p>
            <p class="text-slate-400">ငွေပေးချေမှု: <span class="text-white">${inv.method}</span></p>
            <div class="border-t border-slate-800 pt-3 space-y-2">
                ${inv.items.map(i => `
                    <div class="flex justify-between">
                        <span class="text-slate-300">${i.name} x${i.qty}</span>
                        <span class="text-white font-medium">${(i.price * i.qty).toLocaleString()} Ks</span>
                    </div>
                `).join('')}
            </div>
            <div class="border-t border-slate-800 pt-3 space-y-1">
                <div class="flex justify-between text-slate-400"><span>Subtotal</span><span>${inv.subtotal.toLocaleString()} Ks</span></div>
                <div class="flex justify-between text-slate-400"><span>Tax</span><span>${inv.tax.toLocaleString()} Ks</span></div>
                <div class="flex justify-between font-bold text-sm text-white pt-1"><span>Total</span><span class="text-indigo-400">${inv.total.toLocaleString()} Ks</span></div>
            </div>
        </div>
    `;
    document.getElementById('invoice-detail-modal').classList.remove('hidden');
}

window.closeInvoiceDetailModal = function() {
    document.getElementById('invoice-detail-modal').classList.add('hidden');
}
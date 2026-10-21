import { salesHistory, categories, products } from './storage.js';

export function renderReports() {
    const totalSalesSum = salesHistory.reduce((sum, s) => sum + s.total, 0);
    const todayEl = document.getElementById('report-today-sales');
    const monthlyEl = document.getElementById('report-monthly-sales');
    const catEl = document.getElementById('report-total-categories');
    const prodEl = document.getElementById('report-total-products');

    if(todayEl) todayEl.innerText = totalSalesSum.toLocaleString() + ' Ks';
    if(monthlyEl) monthlyEl.innerText = (totalSalesSum * 3.5).toLocaleString() + ' Ks';
    if(catEl) catEl.innerText = categories.length - 1;
    if(prodEl) prodEl.innerText = products.length;

    const topList = document.getElementById('top-products-list');
    if(!topList) return;
    topList.innerHTML = products.slice(0, 3).map((p, idx) => `
        <div class="flex items-center justify-between bg-dark-800/40 p-3 rounded-xl border border-slate-800">
            <div class="flex items-center space-x-3">
                <span class="w-6 h-6 rounded-full bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold text-xs">#${idx+1}</span>
                <span class="font-medium text-sm text-white">${p.name}</span>
            </div>
            <span class="text-xs font-bold text-indigo-400">${p.price.toLocaleString()} Ks</span>
        </div>
    `).join('');
}
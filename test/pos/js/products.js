import { products, saveDataToStorage } from './storage.js';
import { renderProductsGrid } from './pos.js';
import { renderReports } from './reports.js';

export function renderProductTable() {
    const tbody = document.getElementById('products-table-body');
    if(!tbody) return;
    tbody.innerHTML = products.map(p => `
        <tr class="hover:bg-dark-800/40 transition-colors">
            <td class="p-4 flex items-center space-x-3">
                <img src="${p.image}" class="w-10 h-10 rounded-lg object-cover bg-slate-800" onerror="this.src='https://placehold.co/200x200/1e293b/ffffff?text=Item'">
                <span class="font-medium text-white">${p.name}</span>
            </td>
            <td class="p-4 text-slate-400 font-mono text-xs">${p.barcode}</td>
            <td class="p-4"><span class="bg-indigo-500/10 text-indigo-400 text-xs px-2.5 py-1 rounded-lg">${p.category}</span></td>
            <td class="p-4 font-semibold text-white">${p.price.toLocaleString()} Ks</td>
            <td class="p-4"><span class="${p.stock < 20 ? 'text-rose-400 font-bold' : 'text-slate-300'}">${p.stock}</span></td>
            <td class="p-4 text-right space-x-2">
                <button onclick="window.editProduct(${p.id})" class="text-slate-400 hover:text-indigo-400 p-1"><i class="fa-solid fa-pen-to-square"></i></button>
                <button onclick="window.deleteProduct(${p.id})" class="text-slate-400 hover:text-rose-400 p-1"><i class="fa-solid fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

window.openProductModal = function(prodId = null) {
    document.getElementById('product-form').reset();
    document.getElementById('product-id').value = '';
    document.getElementById('product-modal-title').innerText = 'ပစ္စည်းအသစ်ထည့်ရန်';

    if(prodId) {
        const p = products.find(x => x.id === prodId);
        if(p) {
            document.getElementById('product-modal-title').innerText = 'ပစ္စည်းပြင်ဆင်ရန်';
            document.getElementById('product-id').value = p.id;
            document.getElementById('p-name').value = p.name;
            document.getElementById('p-barcode').value = p.barcode;
            document.getElementById('p-category').value = p.category;
            document.getElementById('p-price').value = p.price;
            document.getElementById('p-stock').value = p.stock;
            document.getElementById('p-image').value = p.image;
        }
    }
    document.getElementById('product-modal').classList.remove('hidden');
}

window.closeProductModal = function() {
    document.getElementById('product-modal').classList.add('hidden');
}

window.saveProduct = function(e) {
    e.preventDefault();
    const id = document.getElementById('product-id').value;
    const name = document.getElementById('p-name').value;
    const barcode = document.getElementById('p-barcode').value;
    const category = document.getElementById('p-category').value;
    const price = parseFloat(document.getElementById('p-price').value);
    const stock = parseInt(document.getElementById('p-stock').value);
    const image = document.getElementById('p-image').value || 'https://placehold.co/200x200/1e293b/ffffff?text=Item';

    if(id) {
        const p = products.find(x => x.id == id);
        if(p) {
            p.name = name; p.barcode = barcode; p.category = category; p.price = price; p.stock = stock; p.image = image;
        }
    } else {
        const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({ id: newId, name, barcode, category, price, stock, image });
    }

    saveDataToStorage();
    window.closeProductModal();
    renderProductsGrid();
    renderProductTable();
    renderReports();
}

window.editProduct = function(id) {
    window.openProductModal(id);
}

window.deleteProduct = function(id) {
    if(confirm('ဤပစ္စည်းကို ဖျက်ရန် သေချာပါသလား?')) {
        products = products.filter(p => p.id !== id);
        saveDataToStorage();
        renderProductsGrid();
        renderProductTable();
        renderReports();
    }
}
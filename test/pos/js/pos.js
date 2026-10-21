import { products, salesHistory, saveDataToStorage } from './storage.js';
import { renderProductTable } from './products.js';
import { renderSalesTable } from './sales.js';
import { renderReports } from './reports.js';

export let cart = [];
export let currentActiveCategory = 'အားလုံး (All)';
let lastScannedBarcodeBuffer = '';
let barcodeTimer = null;

export function setupScanner() {
    window.addEventListener('keypress', function(e) {
        if(['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName) && document.activeElement.id !== 'product-search') {
            return;
        }
        if(e.key === 'Enter') {
            if(lastScannedBarcodeBuffer.trim().length > 0) {
                handleScannedBarcode(lastScannedBarcodeBuffer.trim());
                lastScannedBarcodeBuffer = '';
            }
        } else {
            lastScannedBarcodeBuffer += e.key;
            clearTimeout(barcodeTimer);
            barcodeTimer = setTimeout(() => { lastScannedBarcodeBuffer = ''; }, 100);
        }
    });
}

function handleScannedBarcode(code) {
    const product = products.find(p => p.barcode === code);
    if(product) {
        addToCart(product.id);
        showScannerNotification(`စကန်ဖတ်ပြီး: ${product.name}`);
    } else {
        showScannerNotification(`Barcode ရှာမတွေ့ပါ။ (${code})`, true);
    }
}

function showScannerNotification(msg, isError = false) {
    const indicator = document.getElementById('scanner-indicator');
    if(!indicator) return;
    indicator.innerHTML = `<span class="${isError ? 'text-rose-400' : 'text-emerald-400'}">${msg}</span>`;
    setTimeout(() => {
        indicator.innerHTML = `<i class="fa-solid fa-barcode text-indigo-400 text-base"></i> Scanner Active`;
    }, 2500);
}

export function renderCategories(categoriesList, onSelectCategory) {
    const container = document.getElementById('pos-categories');
    if(!container) return;
    container.innerHTML = categoriesList.map(cat => `
        <button onclick="window.selectPOSCategory('${cat.name}')" class="px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${currentActiveCategory === cat.name ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' : 'bg-dark-900 text-slate-300 border border-slate-800 hover:bg-slate-800'}">
            ${cat.name}
        </button>
    `).join('');

    const pCatSelect = document.getElementById('p-category');
    if(pCatSelect) {
        pCatSelect.innerHTML = categoriesList.filter(c => c.id !== 1).map(c => `<option value="${c.name}">${c.name}</option>`).join('');
    }
}

window.selectPOSCategory = function(catName) {
    currentActiveCategory = catName;
    // Will re-render via main event or callback
    window.dispatchEvent(new CustomEvent('categoryChanged', { detail: catName }));
}

export function renderProductsGrid() {
    const grid = document.getElementById('pos-product-grid');
    const searchInput = document.getElementById('product-search');
    if(!grid || !searchInput) return;
    const searchTerm = searchInput.value.toLowerCase();

    const filtered = products.filter(p => {
        const matchCat = currentActiveCategory === 'အားလုံး (All)' || p.category === currentActiveCategory;
        const matchSearch = p.name.toLowerCase().includes(searchTerm) || p.barcode.includes(searchTerm);
        return matchCat && matchSearch;
    });

    if(filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 text-slate-500 text-sm">ပစ္စည်းမရှိပါ။</div>`;
        return;
    }

    grid.innerHTML = filtered.map(p => `
        <div onclick="window.addCartItem(${p.id})" class="bg-dark-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-3 flex flex-col justify-between cursor-pointer transition-all hover:shadow-lg hover:shadow-indigo-500/10 group">
            <div>
                <div class="w-full h-28 rounded-xl bg-slate-800 mb-3 overflow-hidden relative">
                    <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform" onerror="this.src='https://placehold.co/200x200/1e293b/ffffff?text=Item'">
                    <span class="absolute top-2 right-2 bg-dark-950/80 backdrop-blur-sm text-[10px] px-2 py-0.5 rounded-md text-slate-300">Stock: ${p.stock}</span>
                </div>
                <h4 class="font-medium text-sm text-white line-clamp-1">${p.name}</h4>
                <p class="text-xs text-slate-400 mt-0.5">${p.barcode}</p>
            </div>
            <div class="flex justify-between items-center mt-3 pt-2 border-t border-slate-800/60">
                <span class="font-bold text-indigo-400 text-sm">${p.price.toLocaleString()} Ks</span>
                <button class="bg-indigo-600/20 hover:bg-indigo-600 text-indigo-400 hover:text-white w-7 h-7 rounded-lg flex items-center justify-center transition-colors">
                    <i class="fa-solid fa-plus text-xs"></i>
                </button>
            </div>
        </div>
    `).join('');
}

window.addCartItem = function(productId) {
    addToCart(productId);
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if(!product || product.stock <= 0) {
        showScannerNotification('ပစ္စည်းလက်ကျန် မရှိတော့ပါ!', true);
        return;
    }
    const existing = cart.find(item => item.id === productId);
    if(existing) {
        if(existing.qty < product.stock) existing.qty++;
        else showScannerNotification('လက်ကျန်ပစ္စည်း အများဆုံးရောက်ရှိနေပါပြီ', true);
    } else {
        cart.push({ ...product, qty: 1 });
    }
    renderCart();
}

window.updateCartQty = function(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if(item) {
        const product = products.find(p => p.id === productId);
        item.qty += delta;
        if(item.qty <= 0) cart = cart.filter(i => i.id !== productId);
        else if(item.qty > product.stock) item.qty = product.stock;
    }
    renderCart();
}

window.removeFromCart = function(productId) {
    cart = cart.filter(i => i.id !== productId);
    renderCart();
}

window.clearCart = function() {
    cart = [];
    renderCart();
}

export function renderCart() {
    const container = document.getElementById('cart-items-container');
    if(!container) return;
    if(cart.length === 0) {
        container.innerHTML = `
            <div class="text-center text-slate-500 py-16">
                <i class="fa-solid fa-basket-shopping text-4xl mb-3 text-slate-600"></i>
                <p class="text-sm">ခြင်းတောင်းထဲတွင် ပစ္စည်းမရှိသေးပါ</p>
            </div>
        `;
        updateCartTotals();
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="bg-dark-800/50 border border-slate-800 rounded-xl p-3 flex items-center justify-between">
            <div class="overflow-hidden pr-2">
                <h5 class="font-medium text-xs text-white truncate">${item.name}</h5>
                <p class="text-xs text-indigo-400 mt-0.5">${item.price.toLocaleString()} Ks</p>
            </div>
            <div class="flex items-center space-x-2">
                <div class="flex items-center bg-dark-900 border border-slate-700 rounded-lg overflow-hidden">
                    <button onclick="window.updateCartQty(${item.id}, -1)" class="px-2 py-1 text-slate-400 hover:text-white">-</button>
                    <span class="px-2 text-xs font-semibold text-white">${item.qty}</span>
                    <button onclick="window.updateCartQty(${item.id}, 1)" class="px-2 py-1 text-slate-400 hover:text-white">+</button>
                </div>
                <button onclick="window.removeFromCart(${item.id})" class="text-slate-500 hover:text-rose-400 p-1">
                    <i class="fa-solid fa-trash text-xs"></i>
                </button>
            </div>
        </div>
    `).join('');
    updateCartTotals();
}

function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const tax = subtotal * 0.05;
    const total = subtotal + tax;

    const subEl = document.getElementById('cart-subtotal');
    const taxEl = document.getElementById('cart-tax');
    const totEl = document.getElementById('cart-total');
    if(subEl) subEl.innerText = subtotal.toLocaleString() + ' Ks';
    if(taxEl) taxEl.innerText = tax.toLocaleString() + ' Ks';
    if(totEl) totEl.innerText = total.toLocaleString() + ' Ks';
}

// Checkout & Receipt Modal functions
window.openCheckoutModal = function() {
    if(cart.length === 0) {
        showScannerNotification('ခြင်းတောင်းထဲတွင် ပစ္စည်းထည့်ပါဦး', true);
        return;
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0) * 1.05;
    document.getElementById('modal-total-due').innerText = total.toLocaleString() + ' Ks';
    document.getElementById('cash-received').value = Math.ceil(total);
    calculateChange();
    document.getElementById('checkout-modal').classList.remove('hidden');
}

window.closeCheckoutModal = function() {
    document.getElementById('checkout-modal').classList.add('hidden');
}

window.calculateChange = function() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0) * 1.05;
    const received = parseFloat(document.getElementById('cash-received').value) || 0;
    const change = received - total;
    document.getElementById('modal-change-due').innerText = (change >= 0 ? change.toLocaleString() : '0') + ' Ks';
}

window.processCheckout = function() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0) * 1.05;
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const tax = subtotal * 0.05;

    cart.forEach(item => {
        const p = products.find(prod => prod.id === item.id);
        if(p) p.stock -= item.qty;
    });

    const invoiceId = 'INV-' + Math.floor(1000 + Math.random() * 9000);
    const newSale = {
        id: invoiceId,
        date: new Date().toISOString().replace('T', ' ').substring(0, 19),
        items: [...cart],
        subtotal: subtotal,
        tax: tax,
        total: total,
        method: document.getElementById('payment-method').value
    };

    salesHistory.unshift(newSale);
    saveDataToStorage();

    window.closeCheckoutModal();
    cart = [];
    renderCart();
    renderProductsGrid();
    renderProductTable();
    renderSalesTable();
    renderReports();

    openReceiptModal(newSale);
}

function openReceiptModal(inv) {
    document.getElementById('receipt-id').innerText = inv.id;
    document.getElementById('receipt-date').innerText = inv.date;
    document.getElementById('receipt-subtotal').innerText = inv.subtotal.toLocaleString() + ' Ks';
    document.getElementById('receipt-tax').innerText = inv.tax.toLocaleString() + ' Ks';
    document.getElementById('receipt-total').innerText = inv.total.toLocaleString() + ' Ks';
    document.getElementById('receipt-items-list').innerHTML = inv.items.map(i => `
        <div class="flex justify-between">
            <span>${i.name} x${i.qty}</span>
            <span>${(i.price * i.qty).toLocaleString()} Ks</span>
        </div>
    `).join('');
    document.getElementById('receipt-modal').classList.remove('hidden');
}

window.closeReceiptModal = function() {
    document.getElementById('receipt-modal').classList.add('hidden');
}

window.printReceipt = function() {
    window.print();
}
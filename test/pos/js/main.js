import { categories } from './storage.js';
import { setupScanner, renderCategories, renderProductsGrid, renderCart } from './pos.js';
import { renderProductTable } from './products.js';
import { renderCategoryManagement } from './categories.js';
import { renderSalesTable } from './sales.js';
import { renderReports } from './reports.js';

window.onload = function() {
    initApp();
};

function initApp() {
    renderCategories(categories);
    renderProductsGrid();
    renderCart();
    renderProductTable();
    renderCategoryManagement();
    renderSalesTable();
    renderReports();
    setupScanner();
}

// Global Tab Switching
window.switchTab = function(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.getElementById(`tab-${tabId}`).classList.remove('hidden');

    document.querySelectorAll('.nav-link').forEach(el => {
        el.classList.remove('bg-indigo-600', 'text-white', 'shadow-lg', 'shadow-indigo-600/20');
        el.classList.add('text-slate-400', 'hover:bg-slate-800', 'hover:text-white');
        if(el.getAttribute('data-target') === tabId) {
            el.classList.add('bg-indigo-600', 'text-white', 'shadow-lg', 'shadow-indigo-600/20');
            el.classList.remove('text-slate-400', 'hover:bg-slate-800', 'hover:text-white');
        }
    });

    if(window.innerWidth < 768) {
        toggleSidebar();
    }
}

window.toggleSidebar = function() {
    const sidebar = document.getElementById('sidebar');
    if(sidebar) sidebar.classList.toggle('-translate-x-full');
}

// Event Listeners for Updates
window.addEventListener('categoryChanged', () => {
    renderCategories(categories);
    renderProductsGrid();
});

window.addEventListener('categoriesUpdated', () => {
    renderCategories(categories);
    renderCategoryManagement();
    renderProductTable();
});

window.filterProducts = function() {
    renderProductsGrid();
}
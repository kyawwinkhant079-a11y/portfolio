import { categories, products, saveDataToStorage } from './storage.js';
import { renderCategories } from './pos.js';

export function renderCategoryManagement(onCategoryUpdated) {
    const grid = document.getElementById('categories-grid');
    if(!grid) return;
    grid.innerHTML = categories.filter(c => c.id !== 1).map(c => {
        const count = products.filter(p => p.category === c.name).length;
        return `
            <div class="bg-dark-900 border border-slate-800 p-5 rounded-2xl flex justify-between items-center shadow-xl">
                <div>
                    <h4 class="font-bold text-white">${c.name}</h4>
                    <p class="text-xs text-slate-400 mt-1">${count} items available</p>
                </div>
                <button onclick="window.deleteCategory('${c.name}')" class="text-slate-500 hover:text-rose-400 p-2"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
    }).join('');
}

window.openCategoryModal = function() {
    document.getElementById('category-modal').classList.remove('hidden');
}

window.closeCategoryModal = function() {
    document.getElementById('category-modal').classList.add('hidden');
}

window.saveCategory = function(e) {
    e.preventDefault();
    const name = document.getElementById('cat-name').value;
    if(!categories.some(c => c.name === name)) {
        categories.push({ id: categories.length + 1, name });
        saveDataToStorage();
        window.dispatchEvent(new Event('categoriesUpdated'));
    }
    window.closeCategoryModal();
}

window.deleteCategory = function(catName) {
    if(confirm('ဤအမျိုးအစားကို ဖျက်ရန် သေချာပါသလား?')) {
        // Remove from categories array
        let index = categories.findIndex(c => c.name === catName);
        if(index > -1) categories.splice(index, 1);
        saveDataToStorage();
        window.dispatchEvent(new Event('categoriesUpdated'));
    }
}
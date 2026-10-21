export let categories = JSON.parse(localStorage.getItem('pos_categories')) || [
    { id: 1, name: 'အားလုံး (All)' },
    { id: 2, name: 'သောက်စရာ (Drinks)' },
    { id: 3, name: 'မုန့်နှင့်သရေစာ (Snacks)' },
    { id: 4, name: 'အိမ်သုံးပစ္စည်း (Household)' },
    { id: 5, name: 'အိမ်သုံးပစ္စည်း (Household)' }
];

export let products = JSON.parse(localStorage.getItem('pos_products')) || [
    { id: 1, name: 'ရေသန့် (Alpha Water)', barcode: '88501111', category: 'သောက်စရာ (Drinks)', price: 500, stock: 120, image: 'https://placehold.co/200x200/1e293b/ffffff?text=Water' },
    { id: 2, name: 'ကိုကာကိုလာ (Coca Cola)', barcode: '88502222', category: 'သောက်စရာ (Drinks)', price: 1200, stock: 45, image: 'https://placehold.co/200x200/1e293b/ffffff?text=Cola' },
    { id: 3, name: 'အာလူးကြော် (Lay Chips)', barcode: '88503333', category: 'မုန့်နှင့်သရေစာ (Snacks)', price: 1500, stock: 30, image: 'https://placehold.co/200x200/1e293b/ffffff?text=Chips' },
    { id: 4, name: 'ချိုချဉ် (Mentos)', barcode: '88504444', category: 'မုန့်နှင့်သရေစာ (Snacks)', price: 300, stock: 200, image: 'https://placehold.co/200x200/1e293b/ffffff?text=Candy' },
    { id: 5, name: 'ဆပ်ပြာမှုန့် (Omo)', barcode: '88505555', category: 'အိမ်သုံးပစ္စည်း (Household)', price: 3500, stock: 15, image: 'https://placehold.co/200x200/1e293b/ffffff?text=Omo' }
];

export let salesHistory = JSON.parse(localStorage.getItem('pos_sales')) || [
    { id: 'INV-1001', date: '2026-10-18 14:20', items: [{ name: 'ရေသန့် (Alpha Water)', qty: 2, price: 500 }], subtotal: 1000, tax: 50, total: 1050, method: 'Cash' },
    { id: 'INV-1002', date: '2026-10-18 15:05', items: [{ name: 'ကိုကာကိုလာ (Coca Cola)', qty: 1, price: 1200 }, { name: 'အာလူးကြော် (Lay Chips)', qty: 1, price: 1500 }], subtotal: 2700, tax: 135, total: 2835, method: 'KBZPay' }
];

export function saveDataToStorage() {
    localStorage.setItem('pos_categories', JSON.stringify(categories));
    localStorage.setItem('pos_products', JSON.stringify(products));
    localStorage.setItem('pos_sales', JSON.stringify(salesHistory));
}
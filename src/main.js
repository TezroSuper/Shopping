import { TezroBridge } from '../../tezro-core-bridge.js';

// پروڈکٹ ڈیٹا (قلیل ڈیٹا - صرف ضروری انفارمیشن)
const products = [
    { id: 1, name: "ٹیزرو کٹ", price: 1200, icon: "📦" },
    { id: 2, name: "اسمارٹ گیجٹ", price: 2500, icon: "📱" }
];

const renderUI = () => {
    const root = document.getElementById('app-root');
    root.innerHTML = `
        <div class="p-4 bg-[#0A192F] min-h-screen text-right font-mono">
            <h2 class="text-white font-black border-b border-slate-700 pb-2 mb-4">🛒 ٹیزرو مارکیٹ</h2>
            <div class="grid grid-cols-2 gap-3" id="product-list">
                ${products.map(p => `
                    <div class="bg-slate-900 p-3 border border-slate-700 text-center">
                        <div class="text-3xl">${p.icon}</div>
                        <h4 class="text-white text-[10px] mt-2">${p.name}</h4>
                        <p class="text-orange-500 font-bold text-[11px]">Rs. ${p.price}</p>
                        <button onclick="window.purchase(${p.id})" class="w-full bg-orange-600 text-white mt-2 py-1 text-[9px] font-black uppercase">خریدیں</button>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
};

window.purchase = (id) => {
    const item = products.find(p => p.id === id);
    const balance = TezroBridge.getGlobalData('BALANCE') || 0;
    
    if (balance >= item.price) {
        TezroBridge.saveGlobalData('BALANCE', balance - item.price);
        alert("✅ آرڈر کامیاب!");
        // یہاں شپمنٹ ریپو کو ٹرگر کریں گے
    } else {
        alert("⚠️ ناکافی بیلنس!");
        window.location.href = "http://localhost:5174"; // بینک ریپو
    }
};

renderUI();

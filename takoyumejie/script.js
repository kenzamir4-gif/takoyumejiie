/* script.js - VERSI PYTHON BACKEND */

const menuItems = [
    { category: "Takoyaki", name: "Takoyaki Original", price: 1000 },
    { category: "Takoyaki", name: "Takoyaki Sosis Bakso", price: 2000 },
    { category: "Takoyaki", name: "Takoyaki Cheese", price: 2000 },
    { category: "Takoyaki", name: "Takoyaki Octopus", price: 2000 },
    { category: "Takoyaki", name: "Takoyaki Cumi", price: 2000 },
    { category: "Takoyaki", name: "Takoyaki Udang", price: 2000 },
    { category: "Takoyaki", name: "Takoyaki Mix", price: 2000 },
    { category: "Okonomiyaki", name: "Okonomiyaki Biasa", price: 15000 },
    { category: "Okonomiyaki", name: "Okonomiyaki Seafood", price: 20000 },
    { category: "Extra", name: "Extra Cakalang", price: 4000 },
    { category: "Extra", name: "Extra Cheese", price: 3000 },
];

const belanjaItems = [
    { category: "Bahan Baku", name: "Tepung 1000gr", price: 13000 },
    { category: "Bahan Baku", name: "Meizena 1000gr", price: 25000 },
    { category: "Bahan Baku", name: "Royco 250gr", price: 10000 },
    { category: "Bahan Baku", name: "Air 19L", price: 19000 },
    { category: "Isian", name: "Sosis Geboy (21pcs)", price: 13000 },
    { category: "Isian", name: "Bakso Matahari (10pcs)", price: 7000 },
    { category: "Isian", name: "Octopus 1000gr", price: 70000 },
    { category: "Isian", name: "Keju 250gr", price: 12000 },
    { category: "Isian", name: "Cumi/Udang 1000gr", price: 50000 },
    { category: "Isian", name: "Kol 3000gr", price: 10000 },
    { category: "Packaging", name: "Sumpit (50pcs)", price: 13000 },
    { category: "Packaging", name: "Tusuk Sate (1000pcs)", price: 12000 },
    { category: "Packaging", name: "Styrofoam Bubur (100pcs)", price: 25000 },
    { category: "Packaging", name: "Styrofoam Burger (200pcs)", price: 46000 },
    { category: "Packaging", name: "Plastik Dayak 15 (200pcs)", price: 12000 },
    { category: "Packaging", name: "Plastik Dayak 24 (100pcs)", price: 12000 },
    { category: "Packaging", name: "Kertas Minyak (50pcs)", price: 5000 },
    { category: "Bahan Utama", name: "Minyak 1000ml", price: 20000 },
    { category: "Bahan Utama", name: "Gas 3kg", price: 20000 },
    { category: "Finishing", name: "Saus Gormet 1000gr", price: 18000 },
    { category: "Finishing", name: "Saus Mayo 1000gr", price: 25000 },
    { category: "Finishing", name: "Saus Tomat 1000gr", price: 12000 },
    { category: "Finishing", name: "Cakalang 250gr", price: 30000 },
    { category: "URGEN!", name: "Royco 500 (6gr)", price: 500 },
    { category: "URGEN!", name: "Air 1000ml", price: 5000 },
    { category: "URGEN!", name: "Kol 1500gr", price: 5000 },
    { category: "URGEN!", name: "Meizena 250gr", price: 7000 },
    { category: "URGEN!", name: "Minyak 200ml", price: 5000 },
];

let cart = [];
const formatRp = (num) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

document.addEventListener('DOMContentLoaded', () => {
    // Check page
    const page = document.body.getAttribute('data-page');
    if(document.getElementById('dateInput')) document.getElementById('dateInput').valueAsDate = new Date();

    // Audio Context Hack
    document.body.addEventListener('click', () => {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) { const ctx = new AudioContext(); if (ctx.state === 'suspended') ctx.resume(); }
    }, { once: true });

    if (page === 'kasir') renderProducts(menuItems, 'product-list');
    else if (page === 'belanja') renderProducts(belanjaItems, 'product-list');
    else if (page === 'rpemesanan') loadRpemesanan();
    else if (page === 'rbelanja') loadRbelanja();
    else if (page === 'keuangan') loadKeuangan();
});

function renderProducts(items, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const groups = items.reduce((groups, item) => {
        (groups[item.category] = groups[item.category] || []).push(item); return groups;
    }, {});
    for (const category in groups) {
        const h3 = document.createElement('h3'); h3.className='category-title'; h3.textContent=category; container.appendChild(h3);
        groups[category].forEach(item => {
            const card = document.createElement('div'); card.className='card';
            card.innerHTML = `<h4>${item.name}</h4><p>${formatRp(item.price)}</p>`;
            card.onclick = () => addToCart(item); container.appendChild(card);
        });
    }
}
function addToCart(item) {
    const ex = cart.find(x => x.name === item.name); if(ex) ex.qty++; else cart.push({...item,qty:1}); updateCartDisplay();
}
function changeQty(name, d) {
    const item = cart.find(x => x.name === name); if(item){item.qty+=d; if(item.qty<=0) removeFromCart(name); else updateCartDisplay();}
}
function updateQty(name, val) {
    const item = cart.find(x => x.name === name); if(item){item.qty=parseInt(val); if(item.qty<=0) removeFromCart(name); else updateCartDisplay();}
}
function removeFromCart(name) { cart = cart.filter(x => x.name !== name); updateCartDisplay(); }
function updateCartDisplay() {
    const el = document.getElementById('cart-items'); const tot = document.getElementById('total-display');
    if(!el) return; el.innerHTML=''; let t=0;
    cart.forEach(i=>{ t+=i.price*i.qty; el.innerHTML+=`<div class="cart-item"><div><b>${i.name}</b><br><small>${formatRp(i.price)}</small></div><div class="cart-controls"><button onclick="changeQty('${i.name}',-1)">-</button><input type="number" value="${i.qty}" onchange="updateQty('${i.name}',this.value)"><button onclick="changeQty('${i.name}',1)">+</button></div></div>`; });
    tot.textContent = formatRp(t);
}

// SUARA
function bunyi() { try{const A=window.AudioContext||window.webkitAudioContext;if(A){const c=new A();const o=c.createOscillator();const g=c.createGain();o.connect(g);g.connect(c.destination);o.type='sine';o.frequency.setValueAtTime(1000,c.currentTime);g.gain.setValueAtTime(1,c.currentTime);g.gain.exponentialRampToValueAtTime(0.01,c.currentTime+0.5);o.start();o.stop(c.currentTime+0.5);}}catch(e){} }
function bicara(txt) { if('speechSynthesis'in window){window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang='id-ID';u.rate=1;u.pitch=1.3;window.speechSynthesis.speak(u);} }

// CHECKOUT KE PYTHON
function checkout(type) {
    if (cart.length === 0) { alert("Kosong bro!"); return; }
    const date = document.getElementById('dateInput').value;
    const method = document.getElementById('paymentMethod').value;
    const total = cart.reduce((acc, i) => acc + (i.price * i.qty), 0);
    const terbilang = formatRp(total).replace("Rp","").split(",")[0];

    let trx = { id: Date.now(), date, items: cart, method, total };
    let pesanWA = "";
    let suaraText = "";

    if (type === 'sales') {
        const cust = document.getElementById('customerName').value || "-";
        trx.customer = cust;
        let hist = JSON.parse(localStorage.getItem('salesHistory')) || [];
        hist.push(trx); localStorage.setItem('salesHistory', JSON.stringify(hist));
        
        suaraText = `Pesanan masuk, ${terbilang} rupiah.`;
        pesanWA = `*🔥 ORDER BARU 🔥*\n👤: ${cust}\n📅: ${date}\n💰: ${method}\n\n`;
        cart.forEach(i => pesanWA += `▪️ ${i.name} (${i.qty})\n`);
        pesanWA += `\n*TOTAL: ${formatRp(total)}*`;

    } else if (type === 'expense') {
        trx.categoryTime = document.getElementById('catTime').value;
        let hist = JSON.parse(localStorage.getItem('expenseHistory')) || [];
        hist.push(trx); localStorage.setItem('expenseHistory', JSON.stringify(hist));
        
        suaraText = `Belanja disimpan.`;
        pesanWA = `*🛒 BELANJA 🛒*\n📅: ${date}\n⏰: ${trx.categoryTime}\n\n`;
        cart.forEach(i => pesanWA += `🔻 ${i.name} (${i.qty})\n`);
        pesanWA += `\n*KELUAR: ${formatRp(total)}*`;
    }

    bunyi();
    setTimeout(() => bicara(suaraText), 600);

    // KIRIM KE PYTHON (FLASK)
    fetch('/kirim_wa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pesan: pesanWA })
    })
    .then(res => res.json())
    .then(data => console.log("Status Python:", data))
    .catch(err => console.error("Gagal konek Python:", err));

    const totEl = document.getElementById('total-display');
    if(totEl) {
        totEl.innerHTML = "<span style='color:green'>SUKSES!</span>";
        setTimeout(() => { cart=[]; updateCartDisplay(); if(document.getElementById('customerName')) document.getElementById('customerName').value=''; }, 2000);
    }
}

function deleteTransaction(id, type) {
    if(!confirm("Hapus permanen?")) return;
    const key = type==='sales' ? 'salesHistory' : 'expenseHistory';
    let data = JSON.parse(localStorage.getItem(key)) || [];
    data = data.filter(i => i.id !== id);
    localStorage.setItem(key, JSON.stringify(data));
    if(type==='sales') loadRpemesanan(); else loadRbelanja();
}
function loadRpemesanan() {
    const el = document.querySelector('#salesTable tbody'); if(!el) return; el.innerHTML='';
    const d = JSON.parse(localStorage.getItem('salesHistory')) || [];
    d.sort((a,b)=>new Date(b.date)-new Date(a.date)).forEach(t => {
        t.items.forEach(i => el.innerHTML += `<tr><td>${t.date}</td><td>${t.customer}</td><td>${i.name}</td><td>${i.qty}</td><td>${formatRp(i.price)}</td><td>${formatRp(i.price*i.qty)}</td><td>${t.method}</td><td><button class="btn-delete" onclick="deleteTransaction(${t.id},'sales')">🗑️</button></td></tr>`);
    });
}
function loadRbelanja() {
    const el = document.querySelector('#expenseTable tbody'); if(!el) return; el.innerHTML='';
    const d = JSON.parse(localStorage.getItem('expenseHistory')) || [];
    d.sort((a,b)=>new Date(b.date)-new Date(a.date)).forEach(t => {
        t.items.forEach(i => el.innerHTML += `<tr><td>${t.date}</td><td>${i.name}</td><td>${i.qty}</td><td>${formatRp(i.price)}</td><td>${formatRp(i.price*i.qty)}</td><td>${t.method}</td><td>${t.categoryTime}</td><td><button class="btn-delete" onclick="deleteTransaction(${t.id},'expense')">🗑️</button></td></tr>`);
    });
}
function loadKeuangan() {
    const el = document.querySelector('#financeTable tbody'); if(!el) return;
    const s = JSON.parse(localStorage.getItem('salesHistory')) || [];
    const e = JSON.parse(localStorage.getItem('expenseHistory')) || [];
    const dates = [...new Set([...s.map(x=>x.date),...e.map(x=>x.date)])].sort((a,b)=>new Date(b)-new Date(a));
    dates.forEach(d => {
        let iC=0,iT=0,eC=0,eT=0;
        s.filter(x=>x.date===d).forEach(x=>{ x.method==='Cash'?iC+=x.total:iT+=x.total });
        e.filter(x=>x.date===d).forEach(x=>{ x.method==='Cash'?eC+=x.total:eT+=x.total });
        const net = (iC+iT)-(eC+eT);
        el.innerHTML += `<tr><td>${d}</td><td>Cash: ${formatRp(iC)}<br>TF: ${formatRp(iT)}<br><b>Tot: ${formatRp(iC+iT)}</b></td><td>Cash: ${formatRp(eC)}<br>TF: ${formatRp(eT)}<br><b>Tot: ${formatRp(eC+eT)}</b></td><td style="color:${net>=0?'green':'red'};font-weight:bold">Bersih: ${formatRp(net)}</td></tr>`;
    });
}
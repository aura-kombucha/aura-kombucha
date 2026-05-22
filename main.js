// AURA KOMBUCHA - Core JS Engine

const defaultPrices = {
    '330ml': { old: 95, new: 85, label: '330ml sklo' },
    '500ml': { old: 105, new: 99, label: '500ml plast' }
};

const products = [
  { id: 'clitorie', name: 'CLITORIE', aura: 'var(--clitorie)', colorHex: '#6b35a8', filter: 'herbal', tags: ['floral', 'mystical', 'herbal'], ingr: 'green tea, Clitoria ternatea flower, cane sugar, kombucha culture', desc: 'Květ, který mění barvu. Kouzelná modř v každém doušku.' },
  { id: 'mojito', name: 'MOJITO', aura: 'var(--mojito)', colorHex: '#2d8a52', filter: 'herbal', tags: ['fresh', 'citrus', 'refreshing'], ingr: 'green tea, fresh mint, lime juice, cane sugar', desc: 'Letní podvečer v lahvi.' },
  { id: 'yerba', name: 'YERBA MATÉ', aura: 'var(--yerba)', colorHex: '#c9a84c', filter: 'energizing', tags: ['energizing', 'earthy', 'bittersweet'], ingr: 'Yerba Maté, cane sugar, kombucha culture', desc: 'Energie pralesů, zkrocená fermentací.' },
  { id: 'sipek', name: 'ŠÍPEK', aura: 'var(--sipek)', colorHex: '#c0392b', filter: 'fruity', tags: ['fruity', 'wild', 'tart'], ingr: 'black tea, wild rosehip, cane sugar', desc: 'Divoká příroda v dokonalém kvasu.' },
  { id: 'merunka', name: 'MERUŇKA', aura: 'var(--merunka)', colorHex: '#d4852a', filter: 'fruity', tags: ['sweet', 'velvety', 'sunny'], ingr: 'oolong tea, apricot purée, cane sugar', desc: 'Sluneční zralost v každé kapce.' },
  { id: 'mango', name: 'MANGO', aura: 'var(--mango)', colorHex: '#e8a020', filter: 'fruity', tags: ['tropical', 'sweet', 'exotic'], ingr: 'green tea, Alphonso mango purée, cane sugar', desc: 'Tropická extravagance, ukotvená fermentací.' },
  { id: 'ananas-matcha', name: 'ANANAS & MATCHA', aura: 'var(--gold)', colorHex: '#d6cf3e', filter: 'preorder', tags: ['tropical', 'matcha', 'ashwagandha'], ingr: 'green tea, matcha, pineapple purée, ashwagandha, cane sugar', desc: 'Těšte se na explozi chutí s adaptogeny.', preorder: true }
];

const memes = [
  "AURA +100", "AURA +fermentace", "AURA: LEGENDARY", 
  "gut check ✓", "probiotika loading...", "střeva spokojená",
  "vibe upgraded", "aura aktivována 🌈", "FERMENTED W",
  "tvoje střeva tě milují", "kombucha enjoyer detected",
  "AURA × příroda = nekonečno", "microbiome goes brrr",
  "zkvašeno s láskou", "unlocked: gut health achievement",
  "AURA + přátelé = ∞", "fermentace is a lifestyle",
  "Liberec represent 🍵", "živé kultury have entered the chat"
];

// ----------------------------------------------------
// 1. Render Products
// ----------------------------------------------------
function renderProducts() {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';
    
    products.forEach((p, i) => {
        const pulseDur = (3 + Math.random() * 2).toFixed(2) + 's';
        
        const card = document.createElement('div');
        card.className = `product-card reveal-on-scroll ${p.preorder ? 'preorder' : ''}`;
        card.dataset.filter = p.filter;
        card.style.setProperty('--aura-color', p.aura);
        card.style.setProperty('--pulse-dur', pulseDur);
        card.style.transitionDelay = `${i * 100}ms`;
        
        const preOrderHtml = p.preorder ? `<div class="preorder-badge">TĚŠTE SE / PRE-ORDER</div>` : '';
        const statusHtml = p.preorder ? `<span class="stock-status" style="color:var(--gold)">Brzy dostupné</span>` : `<span class="stock-status">Skladem — odesíláme do 24h</span>`;
        const btnText = p.preorder ? 'Předobjednat' : 'Přidat do košíku';
        
        card.innerHTML = `
            ${preOrderHtml}
            <div class="ingredients-tooltip">${p.ingr}</div>
            <div class="bottle-visual">
                <svg class="bottle-svg" viewBox="0 0 100 250" preserveAspectRatio="xMidYMax meet">
                    <defs>
                        <clipPath id="clip-${p.id}">
                            <path d="M35,0 L65,0 L65,30 Q65,60 85,80 L85,240 Q85,250 75,250 L25,250 Q15,250 15,240 L15,80 Q35,60 35,30 Z" />
                        </clipPath>
                    </defs>
                    <path d="M35,0 L65,0 L65,30 Q65,60 85,80 L85,240 Q85,250 75,250 L25,250 Q15,250 15,240 L15,80 Q35,60 35,30 Z" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
                    <g clip-path="url(#clip-${p.id})">
                        <path class="bottle-liquid" id="liq-${p.id}" d="M-50,150 Q0,130 50,150 T150,150 L150,300 L-50,300 Z" />
                    </g>
                    <path d="M25,90 Q20,150 25,230" stroke="rgba(255,255,255,0.3)" stroke-width="2" fill="none" />
                </svg>
            </div>
            <h3 class="product-name" style="color: ${p.aura}">${p.name}</h3>
            <p class="product-desc">${p.desc}</p>
            <div class="product-tags">
                ${p.tags.map(t => `<span class="ptag">${t}</span>`).join('')}
            </div>
            ${statusHtml}
            
            <div class="volume-selector" id="vol-selector-${p.id}">
                <button class="vol-btn active" onclick="updateVolume('${p.id}', '330ml')">330 ml sklo</button>
                <button class="vol-btn" onclick="updateVolume('${p.id}', '500ml')">500 ml plast</button>
            </div>

            <div class="product-bottom">
                <div class="price-display">
                    <span class="sale-badge">Letní akce</span>
                    <span class="price-old" id="price-old-${p.id}">${defaultPrices['330ml'].old} Kč</span>
                    <span class="price-new" id="price-new-${p.id}">${defaultPrices['330ml'].new} Kč</span>
                </div>
                <div class="qty-selector">
                    <button class="qty-btn" onclick="updateQty('${p.id}', -1)">-</button>
                    <span class="qty-val" id="qty-${p.id}">1</span>
                    <button class="qty-btn" onclick="updateQty('${p.id}', 1)">+</button>
                </div>
                <button class="add-to-cart-btn" data-id="${p.id}" data-vol="330ml" data-name="${p.name}" data-price="${defaultPrices['330ml'].new}" onclick="addToCart(this, event)">${btnText}</button>
            </div>
        `;
        grid.appendChild(card);
    });
}
renderProducts();

window.updateVolume = function(id, vol) {
    const selector = document.getElementById(`vol-selector-${id}`);
    const btns = selector.querySelectorAll('.vol-btn');
    btns.forEach(b => b.classList.remove('active'));
    
    // Find the clicked button and make it active
    const btn = Array.from(btns).find(b => b.innerText.includes(vol.replace('ml', ' ml')));
    if(btn) btn.classList.add('active');

    // Update prices
    document.getElementById(`price-old-${id}`).innerText = defaultPrices[vol].old + ' Kč';
    document.getElementById(`price-new-${id}`).innerText = defaultPrices[vol].new + ' Kč';

    // Update Add to cart button data
    const addBtn = document.querySelector(`.add-to-cart-btn[data-id="${id}"]`);
    addBtn.setAttribute('data-vol', vol);
    addBtn.setAttribute('data-price', defaultPrices[vol].new);
}

// ----------------------------------------------------
// 2. Parallax Bottle Liquid
// ----------------------------------------------------
window.addEventListener('scroll', () => {
    const cards = document.querySelectorAll('.product-card');
    const windowHeight = window.innerHeight;
    
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < windowHeight && rect.bottom > 0) {
            const progress = 1 - (rect.top / windowHeight);
            const offset = 20 - (progress * 40); 
            const liquid = card.querySelector('.bottle-liquid');
            if (liquid) {
                liquid.style.transform = `translateY(${offset}px)`;
            }
        }
    });
});

// ----------------------------------------------------
// 3. Canvas Background Engine
// ----------------------------------------------------
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let width, height;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Using larger organic blobs to work with the SVG watercolor filter
const auraBlobs = products.map((p, i) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 400 + Math.random() * 300,
    color: p.colorHex,
    vx: (Math.random() - 0.5) * 1.5,
    vy: (Math.random() - 0.5) * 1.5,
    baseX: Math.random() * 1000,
    baseY: Math.random() * 1000
}));

const isMobile = window.innerWidth < 768;
const maxParticles = isMobile ? 20 : 60;
let particles = [];

for(let i=0; i<maxParticles; i++) {
    const p = products[i % products.length];
    particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 2.4,
        vy: (Math.random() - 0.5) * 2.4,
        radius: 4 + Math.random() * 6,
        color: p.colorHex,
        life: Infinity
    });
}

function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : {r:255,g:255,b:255};
}

function mixColors(c1, c2) {
    const rgb1 = hexToRgb(c1);
    const rgb2 = hexToRgb(c2);
    const r = Math.floor((rgb1.r + rgb2.r)/2);
    const g = Math.floor((rgb1.g + rgb2.g)/2);
    const b = Math.floor((rgb1.b + rgb2.b)/2);
    return `rgb(${r},${g},${b})`;
}

function spawnBurst(x, y, color) {
    for(let i=0; i<12; i++) {
        const angle = (Math.PI * 2 / 12) * i;
        const speed = 2 + Math.random() * 2;
        particles.push({
            x: x, y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            radius: 3,
            color: color,
            life: 48
        });
    }
}

let time = 0;
function animateCanvas() {
    time += 0.01;
    
    ctx.clearRect(0, 0, width, height);
    
    // Draw Layer 1: Aurora / Watercolor Blobs
    ctx.globalCompositeOperation = 'screen';
    auraBlobs.forEach((b) => {
        b.x += b.vx + Math.sin(time + b.baseX) * 0.8;
        b.y += b.vy + Math.cos(time + b.baseY) * 0.8;
        
        if (b.x < -b.radius) b.x = width + b.radius;
        if (b.x > width + b.radius) b.x = -b.radius;
        if (b.y < -b.radius) b.y = height + b.radius;
        if (b.y > height + b.radius) b.y = -b.radius;

        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);
        grad.addColorStop(0, b.color + '44'); // slightly more opaque to pop through filter
        grad.addColorStop(1, 'transparent');
        
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fill();
    });
    
    // Draw Layer 2: Particles
    ctx.globalCompositeOperation = 'source-over';
    
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        
        if (p.x < 0 || p.x > width) p.vx *= -0.9;
        if (p.y < 0 || p.y > height) p.vy *= -0.9;
        
        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));

        if (p.life !== Infinity) {
            p.life--;
            if (p.life <= 0) {
                particles.splice(i, 1);
                continue;
            }
        }

        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life === Infinity ? 0.8 : p.life / 48;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
    }
    
    for(let i=0; i<particles.length; i++) {
        for(let j=i+1; j<particles.length; j++) {
            const p1 = particles[i];
            const p2 = particles[j];
            if (p1.life !== Infinity || p2.life !== Infinity) continue;

            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            
            if (dist < 12) {
                const burstColor = mixColors(p1.color, p2.color);
                spawnBurst((p1.x+p2.x)/2, (p1.y+p2.y)/2, burstColor);
                
                p1.vx += dx * 0.05;
                p1.vy += dy * 0.05;
                p2.vx -= dx * 0.05;
                p2.vy -= dy * 0.05;
            }
        }
    }

    requestAnimationFrame(animateCanvas);
}
animateCanvas();

// ----------------------------------------------------
// 4. Cinematic Intro
// ----------------------------------------------------
const introOverlay = document.getElementById('intro-overlay');
const introText = document.getElementById('intro-text');
const skipBtn = document.getElementById('skip-intro');

let introSkipped = false;

function finishIntro() {
    if (introSkipped) return;
    introSkipped = true;
    introOverlay.style.opacity = '0';
    setTimeout(() => {
        introOverlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 800);
}

skipBtn.addEventListener('click', finishIntro);

window.addEventListener('load', () => {
    introText.style.transition = 'all 1.8s cubic-bezier(0.16, 1, 0.3, 1)';
    
    setTimeout(() => {
        introText.style.opacity = '1';
        introText.style.transform = 'scale(1)';
        introText.style.filter = 'blur(0)';
    }, 100);

    setTimeout(() => {
        if (introSkipped) return;
        introText.classList.add('camera-shake');
    }, 1900);

    setTimeout(() => {
        if (introSkipped) return;
        introText.style.transition = 'opacity 0.6s ease';
        introText.style.opacity = '0';
        
        const colors = products.map(p => p.colorHex);
        for(let c of colors) {
            spawnBurst(width/2, height/2, c);
            spawnBurst(width/2 + (Math.random()-0.5)*100, height/2 + (Math.random()-0.5)*100, c);
        }

        setTimeout(finishIntro, 600);
    }, 2300);
});

// ----------------------------------------------------
// 5. Meme Engine
// ----------------------------------------------------
const memeContainer = document.getElementById('meme-container');

setInterval(() => {
    if (document.hidden) return;
    if (memeContainer.childElementCount > (isMobile ? 3 : 6)) {
        memeContainer.firstChild.remove();
    }

    const text = memes[Math.floor(Math.random() * memes.length)];
    const el = document.createElement('div');
    el.className = 'meme-text';
    el.textContent = text;
    
    const isMega = Math.random() < 0.05;
    if (isMega) {
        el.style.fontSize = isMobile ? '3rem' : '5rem';
        el.style.zIndex = '100';
    } else {
        el.style.fontSize = (0.8 + Math.random() * 0.8) + 'rem';
    }

    el.style.left = (10 + Math.random() * 80) + 'vw';
    el.style.top = (20 + Math.random() * 60) + 'vh';
    
    const rot = (Math.random() - 0.5) * 30;
    el.style.transform = `rotate(${rot}deg) translateY(0)`;
    
    const p = products[Math.floor(Math.random() * products.length)];
    el.style.color = p.colorHex;

    memeContainer.appendChild(el);

    requestAnimationFrame(() => {
        el.style.transition = 'all 3s ease-out';
        el.style.opacity = '1';
        el.style.transform = `rotate(${rot}deg) translateY(-60px)`;
        
        setTimeout(() => {
            el.style.opacity = '0';
            setTimeout(() => el.remove(), 500);
        }, 2500);
    });
}, 2500);

// ----------------------------------------------------
// 6. Scroll Animations & Counters
// ----------------------------------------------------
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            
            if (entry.target.classList.contains('stats-grid')) {
                const numbers = entry.target.querySelectorAll('.stat-number');
                numbers.forEach(num => {
                    const target = parseInt(num.getAttribute('data-target'));
                    animateValue(num, 0, target, 2000);
                });
            }

            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));

function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            obj.innerHTML = end;
        }
    };
    window.requestAnimationFrame(step);
}

const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ----------------------------------------------------
// 7. Shopping Cart System
// ----------------------------------------------------
let cart = JSON.parse(localStorage.getItem('aura_cart_v2')) || [];

function saveCart() {
    localStorage.setItem('aura_cart_v2', JSON.stringify(cart));
    renderCart();
}

const cartBadge = document.getElementById('cart-badge-count');
const cartDrawer = document.getElementById('cart-drawer');
const cartBackdrop = document.getElementById('cart-backdrop');

function showToast(msg) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = msg;
    container.appendChild(toast);
    
    requestAnimationFrame(() => {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    });
}

function burstToCart(e) {
    const rect = e.target.getBoundingClientRect();
    const cartIcon = document.getElementById('cart-toggle').getBoundingClientRect();
    
    for(let i=0; i<5; i++) {
        const el = document.createElement('div');
        el.style.position = 'fixed';
        el.style.left = rect.left + rect.width/2 + 'px';
        el.style.top = rect.top + rect.height/2 + 'px';
        el.style.width = '8px';
        el.style.height = '8px';
        el.style.borderRadius = '50%';
        el.style.backgroundColor = 'var(--gold)';
        el.style.zIndex = '9999';
        el.style.pointerEvents = 'none';
        el.style.transition = 'all 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
        document.body.appendChild(el);
        
        requestAnimationFrame(() => {
            el.style.left = cartIcon.left + 20 + 'px';
            el.style.top = cartIcon.top + 10 + 'px';
            el.style.opacity = '0';
            setTimeout(() => el.remove(), 600);
        });
    }
}

window.updateQty = function(id, delta) {
    const span = document.getElementById(`qty-${id}`);
    if(!span) return;
    let val = parseInt(span.innerText) + delta;
    if (val < 1) val = 1;
    span.innerText = val;
}

window.addToCart = function(btn, event) {
    const baseId = btn.getAttribute('data-id');
    const name = btn.getAttribute('data-name');
    const price = parseInt(btn.getAttribute('data-price'));
    const vol = btn.getAttribute('data-vol') || 'box';
    
    // Unique ID for cart item includes volume
    const cartItemId = baseId + '_' + vol;
    const displayName = vol === 'box' ? name : `${name} (${vol === '330ml' ? '330 ml sklo' : '500 ml plast'})`;
    
    let qty = 1;
    const qtySpan = document.getElementById(`qty-${baseId}`);
    if (qtySpan) qty = parseInt(qtySpan.innerText);

    const existing = cart.find(i => i.id === cartItemId);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ id: cartItemId, baseId, name: displayName, price, qty, vol });
    }
    
    saveCart();
    
    burstToCart(event);
    cartBadge.classList.add('bounce');
    setTimeout(() => cartBadge.classList.remove('bounce'), 300);
    
    const origText = btn.innerText;
    btn.innerText = '✓ Přidáno';
    btn.classList.add('added');
    setTimeout(() => {
        btn.innerText = origText;
        btn.classList.remove('added');
        if(qtySpan) qtySpan.innerText = 1;
    }, 1500);

    showToast(`${name} přidán ✓`);
}

document.querySelectorAll('.add-box-btn').forEach(btn => {
    btn.addEventListener('click', (e) => window.addToCart(btn, e));
});

function renderCart() {
    const itemsContainer = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total-price');
    
    let totalQty = 0;
    let totalPrice = 0;
    
    itemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p style="text-align:center; padding-top:40px; color:var(--text-soft)">Tvůj košík je prázdný.</p>';
    } else {
        cart.forEach(item => {
            totalQty += item.qty;
            totalPrice += item.price * item.qty;
            
            const pData = products.find(p => p.id === item.baseId);
            const color = pData ? pData.aura : 'var(--gold)';

            itemsContainer.innerHTML += `
                <div class="cart-item">
                    <div class="cart-item-visual" style="box-shadow: 0 0 10px ${color}">
                        <div style="width:20px;height:40px;border-radius:4px;border:1px solid rgba(255,255,255,0.2);background:rgba(255,255,255,0.05);position:relative;">
                           <div style="position:absolute;bottom:0;width:100%;height:50%;background:${color};border-radius:0 0 4px 4px;"></div>
                        </div>
                    </div>
                    <div class="cart-item-info">
                        <div class="cart-item-title" style="font-size:0.95rem">${item.name}</div>
                        <div class="cart-item-price">${item.price} Kč</div>
                        <div class="cart-item-controls">
                            <button class="cart-item-qty-btn" onclick="updateCartItem('${item.id}', -1)">-</button>
                            <span>${item.qty}</span>
                            <button class="cart-item-qty-btn" onclick="updateCartItem('${item.id}', 1)">+</button>
                            <button class="cart-item-remove" onclick="removeCartItem('${item.id}')">&times;</button>
                        </div>
                    </div>
                </div>
            `;
        });
    }

    cartBadge.innerText = totalQty;
    totalEl.innerText = totalPrice + ' Kč';
}

window.updateCartItem = function(id, delta) {
    const item = cart.find(i => i.id === id);
    if(item) {
        item.qty += delta;
        if(item.qty <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        saveCart();
    }
}
window.removeCartItem = function(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
}

document.getElementById('cart-toggle').addEventListener('click', () => {
    cartDrawer.classList.add('open');
    cartBackdrop.classList.add('open');
});
document.getElementById('close-cart').addEventListener('click', () => {
    cartDrawer.classList.remove('open');
    cartBackdrop.classList.remove('open');
});
cartBackdrop.addEventListener('click', () => {
    cartDrawer.classList.remove('open');
    cartBackdrop.classList.remove('open');
});

renderCart();

// ----------------------------------------------------
// 8. Checkout Modal
// ----------------------------------------------------
const checkoutOverlay = document.getElementById('checkout-overlay');
document.getElementById('open-checkout').addEventListener('click', () => {
    if (cart.length === 0) {
        showToast('Košík je prázdný.');
        return;
    }
    cartDrawer.classList.remove('open');
    cartBackdrop.classList.remove('open');
    checkoutOverlay.classList.add('open');
});
document.getElementById('close-checkout').addEventListener('click', () => {
    checkoutOverlay.classList.remove('open');
});
document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('checkout-form').style.display = 'none';
    document.getElementById('checkout-success').style.display = 'block';
    
    cart = [];
    saveCart();

    setTimeout(() => {
        checkoutOverlay.classList.remove('open');
        setTimeout(() => {
            document.getElementById('checkout-form').style.display = 'block';
            document.getElementById('checkout-success').style.display = 'none';
            document.getElementById('checkout-form').reset();
        }, 500);
    }, 3000);
});

// ----------------------------------------------------
// 9. Aura Meter
// ----------------------------------------------------
const btnAura = document.getElementById('btn-activate-aura');
const auraCircle = document.getElementById('aura-meter-circle');
const auraLabel = document.getElementById('aura-meter-label');

btnAura.addEventListener('click', () => {
    auraCircle.classList.add('active');
    auraLabel.innerText = "Tvoje aura PO AURA Kombuchě ✓";
    btnAura.style.display = 'none';

    const rect = auraCircle.getBoundingClientRect();
    const cx = rect.left + rect.width/2;
    const cy = rect.top + rect.height/2;
    
    const colors = products.map(p => p.colorHex);
    for(let i=0; i<30; i++) {
        setTimeout(() => {
            spawnBurst(cx + (Math.random()-0.5)*100, cy + (Math.random()-0.5)*100, colors[Math.floor(Math.random()*colors.length)]);
        }, i * 50);
    }

    for(let i=0; i<8; i++) {
        setTimeout(() => {
            const text = memes[Math.floor(Math.random() * memes.length)];
            const el = document.createElement('div');
            el.className = 'meme-text';
            el.textContent = text;
            el.style.fontSize = (1 + Math.random()) + 'rem';
            el.style.left = (20 + Math.random() * 60) + 'vw';
            el.style.top = (rect.top + (Math.random()-0.5)*300) + 'px';
            el.style.color = colors[Math.floor(Math.random()*colors.length)];
            memeContainer.appendChild(el);
            
            requestAnimationFrame(() => {
                el.style.transition = 'all 2s ease-out';
                el.style.opacity = '1';
                el.style.transform = `translateY(-100px) scale(1.2)`;
                setTimeout(() => {
                    el.style.opacity = '0';
                    setTimeout(() => el.remove(), 500);
                }, 1500);
            });
        }, i * 150);
    }
});

// ----------------------------------------------------
// 10. Filters
// ----------------------------------------------------
const filterBtns = document.querySelectorAll('.filter-btn');
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        
        const cards = document.querySelectorAll('.product-card');
        cards.forEach(card => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            if (filter === 'all' || card.getAttribute('data-filter') === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0) scale(1) skewY(0deg)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(40px) scale(0.96) skewY(2deg)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 400);
            }
        });
    });
});

// ----------------------------------------------------
// 11. FAQ Accordion
// ----------------------------------------------------
document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
        const item = q.parentElement;
        const answer = item.querySelector('.faq-answer');
        const isActive = item.classList.contains('active');
        
        document.querySelectorAll('.faq-item').forEach(i => {
            i.classList.remove('active');
            i.querySelector('.faq-answer').style.maxHeight = null;
        });

        if (!isActive) {
            item.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});

// ----------------------------------------------------
// 12. Mobile Menu
// ----------------------------------------------------
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
});
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
    });
});

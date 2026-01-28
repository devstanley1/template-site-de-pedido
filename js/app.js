// CONFIGURAÇÕES DA LOJA
const PHONE_NUMBER = "5586999846614"; // COLOQUE O NÚMERO DA HAMBURGUERIA AQUI (Formato: 55 + DDD + Numero)

// Catálogo de Produtos (Imagens do Unsplash)
const products = [
    { id: 1, name: "Terraço Bacon", price: 28.90, desc: "Pão brioche, 160g carne, muito bacon crocante, queijo cheddar e maionese da casa.", cat: "burger", img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=1000&auto=format&fit=crop" },
    { id: 2, name: "Clássico Salada", price: 24.50, desc: "Pão, carne 160g, alface americana, tomate fresco, queijo prato e molho especial.", cat: "burger", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop" },
    { id: 3, name: "Duplo Cheddar", price: 34.90, desc: "Pão australiano, dois burgers de 160g, dobro de cheddar cremoso e cebola caramelizada.", cat: "burger", img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=1000&auto=format&fit=crop" },
    { id: 4, name: "Coca-Cola 350ml", price: 6.00, desc: "Lata gelada.", cat: "drink", img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=1000&auto=format&fit=crop" },
    { id: 5, name: "Guaraná Ant. 350ml", price: 6.00, desc: "Lata gelada.", cat: "drink", img: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?q=80&w=1000&auto=format&fit=crop" }
];

let cart = [];

// Renderizar Menu
function renderMenu() {
    const burgerList = document.getElementById('burger-list');
    const drinkList = document.getElementById('drink-list');

    products.forEach(p => {
        const card = `
            <div class="product-card">
                <img src="${p.img}" alt="${p.name}" class="product-img">
                <div class="product-info">
                    <div class="product-title">${p.name}</div>
                    <div class="product-desc">${p.desc}</div>
                    <div class="product-price">R$ ${p.price.toFixed(2).replace('.', ',')}</div>
                    <button class="btn-add" onclick="addToCart(${p.id})">Adicionar</button>
                </div>
            </div>
        `;
        if(p.cat === 'burger') burgerList.innerHTML += card;
        else drinkList.innerHTML += card;
    });
}

// Carrinho
function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    updateCartUI();
}

function updateCartUI() {
    const total = cart.reduce((acc, item) => acc + item.price, 0);
    document.getElementById('cart-count').innerText = cart.length + " itens";
    document.getElementById('cart-total').innerText = "R$ " + total.toFixed(2).replace('.', ',');
    
    if(cart.length > 0) document.getElementById('cart-bar').style.display = 'flex';
}

// Checkout
function openCheckout() {
    if(cart.length === 0) return;
    const modal = document.getElementById('checkout-modal');
    const list = document.getElementById('checkout-items');
    const totalEl = document.getElementById('checkout-total');
    
    list.innerHTML = '';
    // Agrupar itens iguais
    const counts = {};
    cart.forEach(x => { counts[x.name] = (counts[x.name] || 0) + 1; });

    let total = 0;
    for (const [name, qty] of Object.entries(counts)) {
        const item = cart.find(x => x.name === name);
        total += item.price * qty;
        list.innerHTML += `
            <div class="cart-item">
                <span>${qty}x ${name}</span>
                <span>R$ ${(item.price * qty).toFixed(2).replace('.', ',')}</span>
            </div>
        `;
    }

    totalEl.innerText = "R$ " + total.toFixed(2).replace('.', ',');
    modal.style.display = 'block';
}

function closeCheckout() {
    document.getElementById('checkout-modal').style.display = 'none';
}

function togglePixInfo() {
    const method = document.getElementById('payment-method').value;
    const pixArea = document.getElementById('pix-area');
    const btn = document.getElementById('btn-finish-order');
    
    if(method === 'PIX') {
        pixArea.style.display = 'block';
        btn.innerHTML = '<i class="fab fa-whatsapp"></i> Finalizar e Enviar Comprovante';
    } else {
        pixArea.style.display = 'none';
        btn.innerHTML = '<i class="fab fa-whatsapp"></i> Finalizar Pedido';
    }
}

// Enviar para WhatsApp
function sendOrder(e) {
    e.preventDefault();
    
    const name = document.getElementById('cust-name').value;
    const address = document.getElementById('cust-address').value;
    const payment = document.getElementById('payment-method').value;
    const notes = document.getElementById('order-notes').value.trim();
    const total = document.getElementById('checkout-total').innerText;

    let msg = `*NOVO PEDIDO - TERRAÇO BURGER* 🍔\n\n`;
    msg += `*Cliente:* ${name}\n`;
    msg += `*Endereço:* ${address}\n\n`;
    msg += `*PEDIDO:*\n`;

    const counts = {};
    cart.forEach(x => { counts[x.name] = (counts[x.name] || 0) + 1; });
    for (const [pName, qty] of Object.entries(counts)) {
        msg += `• ${qty}x ${pName}\n`;
    }

    msg += `\n*TOTAL:* ${total}\n`;
    msg += `*Pagamento:* ${payment}\n`;

    if (notes) {
        msg += `*Observações:* ${notes}\n`;
    }

    if(payment === 'PIX') {
        msg += `\n⚠️ *Atenção:* Vou enviar o comprovante do PIX a seguir!`;
    }

    const url = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
}

// Iniciar
renderMenu();

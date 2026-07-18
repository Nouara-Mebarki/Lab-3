const MENU_ITEMS = [
    { id: 1, name: "Piston Burger", price: 15, category: "Lunch" },
    { id: 2, name: "Steam Tofu", price: 12, category: "Lunch" },
    { id: 3, name: "Bulldog Bowl", price: 14, category: "Dinner" },
    { id: 4, name: "Gear Fries", price: 6, category: "Lunch" },
    { id: 5, name: "Oil Milkshake", price: 7, category: "Breakfast" },
    { id: 6, name: "Steam Brew", price: 4, category: "Breakfast" },
    { id: 7, name: "Nutty Bolt", price: 5, category: "Breakfast" },
    { id: 8, name: "Steel Steak", price: 18, category: "Dinner" },
    { id: 9, name: "Copper Salad", price: 9, category: "Dinner" },
    { id: 10, name: "Smoke Pie", price: 8, category: "Dinner" }
];

document.addEventListener('DOMContentLoaded', () => {
    // Menu
    const container = document.getElementById('menu-container');
    const renderMenu = (cat = "All") => {
        if (!container) return;
        const filtered = cat === "All" ? MENU_ITEMS : MENU_ITEMS.filter(i => i.category === cat);
        container.innerHTML = filtered.map(i => `
            <div class="col-md-4"><div class="card h-100 p-3"><h5>${i.name}</h5><p>$${i.price.toFixed(2)}</p>
            <input type="number" id="qty-${i.id}" value="1" min="1" max="5" class="form-control mb-2">
            <button class="btn btn-primary add-to-cart" data-id="${i.id}">Add to Cart</button></div></div>
        `).join('');
    };
    document.getElementById('category-filter')?.addEventListener('change', (e) => renderMenu(e.target.value));
    renderMenu();

    // Cart Logic
    container?.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const id = e.target.dataset.id;
            const qty = parseInt(document.getElementById(`qty-${id}`).value);
            let cart = JSON.parse(localStorage.getItem('cart') || '[]');
            cart.push({ ...MENU_ITEMS.find(i => i.id == id), qty });
            localStorage.setItem('cart', JSON.stringify(cart));
            alert("Added!");
        }
    });

    if (window.location.pathname.includes('cart.html')) {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const display = document.getElementById('cart-items');
        const subtotal = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
        display.innerHTML = cart.map(i => `<p>${i.name} (x${i.qty}): $${(i.price * i.qty).toFixed(2)}</p>`).join('');
        document.getElementById('cart-totals').innerHTML = `<strong>Total: $${(subtotal * 1.0825).toFixed(2)}</strong>`;
        document.getElementById('confirm-cancel')?.addEventListener('click', () => { localStorage.removeItem('cart'); window.location.href = 'menu.html'; });
        document.getElementById('close-thankyou')?.addEventListener('click', () => { localStorage.removeItem('cart'); window.location.href = 'menu.html'; });
    }
});
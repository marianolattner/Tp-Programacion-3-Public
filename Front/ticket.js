document.addEventListener('DOMContentLoaded', () => {
    const ticketContent = document.getElementById('ticket-content');
    const totalAmount = document.getElementById('total-amount');

    const cart = JSON.parse(localStorage.getItem('cart')) || {};

    if (Object.keys(cart).length === 0) {
        ticketContent.innerHTML = '<p>El carrito está vacío.</p>';
        return;
    }

    let total = 0;

    Object.values(cart).forEach(producto => {
        const { titulo, precio, cantidad, imagen } = producto;
        const subtotal = precio * cantidad;
        total += subtotal;

        const item = document.createElement('div');
        item.classList.add('producto-ticket');

        item.innerHTML = `
            <img src="${imagen}" alt="${titulo}">
            <div class="producto-info">
                <h4>${titulo}</h4>
                <p class="precio">${cantidad} x ${precio} = <strong>${subtotal}</strong></p>
            </div>
        `;

        ticketContent.appendChild(item);
    });

    totalAmount.textContent = total;
});

document.getElementById('btn-imprimir').addEventListener('click', () => {
    window.print();
});

document.addEventListener('DOMContentLoaded', () => {
    const ticketContent = document.getElementById('ticket-content');
    const totalAmount = document.getElementById('total-amount');
    const cart = JSON.parse(localStorage.getItem('cart')) || {};
    const nombre = localStorage.getItem('nombre');
    const ahora = new Date();
    const urlBaseImagenes = 'http://localhost:3000/images/';

    if (Object.keys(cart).length === 0) {
        ticketContent.innerHTML = '<p style="padding:20px;">El carrito está vacío.</p>';
        return;
    }

    let total = 0;
    const productos = [];

    Object.values(cart).forEach(producto => {
        const { titulo, precio, cantidad, imagen } = producto;
        const nombreArchivo = imagen.split('/').pop();
        const rutaCompleta = `${urlBaseImagenes}${nombreArchivo}`;

        const subtotal = precio * cantidad;
        total += subtotal;
        productos.push({ titulo, precio, cantidad, subtotal, imagen: rutaCompleta });

        const item = document.createElement('div');
        item.classList.add('producto-ticket');
        item.innerHTML = `
            <img src="${rutaCompleta}" alt="${titulo}">
            <div class="producto-info">
                <h4>${titulo}</h4>
                <p class="precio">${cantidad} x ${precio} = <strong>${subtotal}</strong></p>
            </div>
        `;
        ticketContent.appendChild(item);
    });

    totalAmount.textContent = total;

    const infoCliente = document.getElementById('info-cliente');
    infoCliente.innerHTML = `
      <strong>Cliente:</strong> ${nombre}<br>
      <strong>Fecha:</strong> ${ahora.toLocaleDateString()}<br>
      <strong>Hora:</strong> ${ahora.toLocaleTimeString()}
    `;

    document.getElementById('btn-volver').addEventListener('click', () => {
        localStorage.clear();
        window.location.href = 'index.html';
    });

    document.getElementById('btn-imprimir').addEventListener('click', () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(16);
        doc.text('Tienda Bronce IV', 105, 20, { align: 'center' });

        doc.setFontSize(10);
        doc.text(`${nombre}, Fecha: ${ahora.toLocaleDateString()} - Hora: ${ahora.toLocaleTimeString()}`, 105, 30, { align: 'center' });

        let y = 45;
        productos.forEach(producto => {
            doc.text(producto.titulo, 20, y);
            doc.text(producto.cantidad.toString(), 120, y);
            doc.text(producto.precio.toString(), 140, y);
            doc.text(producto.subtotal.toString(), 170, y);
            y += 10;
        });

        doc.setFont('helvetica', 'bold');
        doc.text('TOTAL:', 140, y + 10);
        doc.text(total.toString(), 170, y + 10);

        doc.save('ticket_compra.pdf');
    });
});

export class Producto {
    constructor(titulo, precio, imagen, tipo) {
        this.titulo = titulo;
        this.precio = precio;
        this.imagen = imagen;
        this.tipo = tipo;
    }

    createHtmlElement() {
        const div = document.createElement('div');
        div.className = 'tarjeta-producto';

        const img = document.createElement('img');
        img.src = this.imagen;
        img.alt = `Imagen de ${this.titulo}`;
        img.className = 'producto-img';
        div.appendChild(img);

        const nombre = document.createElement('h4');
        nombre.textContent = this.titulo;
        div.appendChild(nombre);

        const precio = document.createElement('p');
        precio.className = 'precio-container';

        const coinImg = document.createElement('img');
        coinImg.src = 'images/coins.png';
        coinImg.alt = 'Moneda';
        coinImg.className = 'icono-moneda';

        const precioTexto = document.createElement('span');
        precioTexto.textContent = `${this.precio}`;

        precio.appendChild(coinImg);
        precio.appendChild(precioTexto);
        div.appendChild(precio);

        const contadorCont = document.createElement('div');
        contadorCont.className = 'contador-container';

        const btnMinus = document.createElement('button');
        btnMinus.textContent = '-';
        btnMinus.className = 'btn-contador btn-minus';

        const contador = document.createElement('span');
        contador.textContent = '0';
        contador.className = 'contador';

        const btnPlus = document.createElement('button');
        btnPlus.textContent = '+';
        btnPlus.className = 'btn-contador btn-plus';

        btnPlus.addEventListener('click', () => {
            contador.textContent = String(parseInt(contador.textContent) + 1);
        });

        btnMinus.addEventListener('click', () => {
            let current = parseInt(contador.textContent);
            if (current > 0) {
                contador.textContent = String(current - 1);
            }
        });

        contadorCont.appendChild(btnMinus);
        contadorCont.appendChild(contador);
        contadorCont.appendChild(btnPlus);
        div.appendChild(contadorCont);

        const btnCarrito = document.createElement('button');
        btnCarrito.textContent = 'Agregar al carrito';
        btnCarrito.className = 'btn-carrito';

        btnCarrito.addEventListener('click', () => {
            const cantidad = parseInt(contador.textContent);
            if (cantidad === 0) return;

            const productoCarrito = {
                titulo: this.titulo,
                precio: this.precio,
                imagen: this.imagen,
                tipo: this.tipo,
                cantidad: cantidad
            };

            let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

            const indexExistente = carrito.findIndex(item => item.titulo === this.titulo);

            if (indexExistente !== -1) {
                carrito[indexExistente].cantidad += cantidad;
            } else {
                carrito.push(productoCarrito);
            }

            localStorage.setItem('carrito', JSON.stringify(carrito));

            alert(`${this.titulo} agregado al carrito (${cantidad})`);
            contador.textContent = '0';
        });

        div.appendChild(btnCarrito);

        return div;
    }
}

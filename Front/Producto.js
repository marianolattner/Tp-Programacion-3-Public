export class Producto {
    constructor(titulo, precio, imagen) {
        this.titulo = titulo;
        this.precio = precio;
        this.imagen = imagen;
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
    precio.textContent = `Precio: $${this.precio}`;
    div.appendChild(precio);

    // Contenedor del contador y botones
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

    return div;
}

}

import { Producto } from './Producto.js';
import { btnSweetAlert } from './functions.js';


var paginaActual = 0;
const productosPorPagina = 10;


let ordenActual = 'ninguno';
let tipoFiltroActual = 'todos';

const toggleBtn = document.getElementById('menu-toggle');
const navBar = document.getElementById('nav-bar-container');
const btnSiguiente = document.getElementById('siguiente');
const btnAnterior = document.getElementById('anterior');

toggleBtn.addEventListener('click', function () {
    navBar.classList.toggle('active');
});

btnAnterior.addEventListener('click', () => {
    let parm = { 'title': 'No puede retroceder', 'icon': 'error' }
    if (paginaActual <= 0) {
        btnSweetAlert(parm);
        // alert('No puede ir atras');
    } else {
        paginaActual -= 1;
        cargarProductos(paginaActual, productosPorPagina);
        actualizarIndicadorPagina();
    }
})


btnSiguiente.addEventListener('click', () => {
    console.log(paginaActual)

    if (((paginaActual + 1) * productosPorPagina) >= totalProductos) {
        let parm = { 'title': 'No puede avanzar mas', 'icon': 'error' };
        btnSweetAlert(parm);
    } else {
        console.log(productosPorPagina)
        paginaActual += 1;
        cargarProductos(paginaActual, productosPorPagina);
        actualizarIndicadorPagina();
    }
});

var productos = [];




var totalProductos = 0;

function actualizarIndicadorPagina() {
    const indicador = document.getElementById('indicador-pagina');
    indicador.textContent = `Página ${paginaActual + 1}`; // +1 porque empieza en 0
}

async function cargarProductos(pagina = 0, size = productosPorPagina) {
    try {
        const res = await fetch(`http://localhost:3000/productos?page=${pagina}&size=${size}`);
        const datos = await res.json();

        totalProductos = datos.total;

        console.log(datos)

        productos = datos.categories.map(element =>
            new Producto(element.nombre, element.precio, element.img, element.tipo)
        );

        aplicarFiltrosYOrdenamiento();


    } catch (error) {
        console.error("Error al cargar productos:", error);
    }
}

cargarProductos(paginaActual).then(() => {
    actualizarIndicadorPagina();
});


const contenedor = document.getElementById('productos-contenedor');

function ordenarPorPrecio(productos) {
    const productosOrdenados = [...productos];
    productosOrdenados.sort(function (a, b) {
        return a.precio - b.precio;
    });
    return productosOrdenados;
}

function ordenarAlfabeticamente(productos) {
    const productosOrdenados = [...productos];
    productosOrdenados.sort(function (a, b) {
        return a.titulo.localeCompare(b.titulo);
    });
    return productosOrdenados;
}

function aplicarFiltrosYOrdenamiento() {
    contenedor.innerHTML = "";

    let productosFiltrados;

    if (tipoFiltroActual === "todos") {
        productosFiltrados = productos;
    } else {
        productosFiltrados = productos.filter(function (p) {
            return p.tipo === tipoFiltroActual;
        });
    }

    if (ordenActual === 'precio') {
        productosFiltrados = ordenarPorPrecio(productosFiltrados);
    } else if (ordenActual === 'alfabetico') {
        productosFiltrados = ordenarAlfabeticamente(productosFiltrados);
    }

    productosFiltrados.forEach(function (producto) {
        contenedor.appendChild(producto.createHtmlElement());
    });
}

function filtrarProductos(tipo) {
    tipoFiltroActual = tipo;
    aplicarFiltrosYOrdenamiento();
}

const filtros = document.querySelectorAll('.btn-filtro[data-tipo]');
filtros.forEach(function (boton) {
    boton.addEventListener('click', function () {
        filtros.forEach(function (btn) {
            btn.classList.remove('activo');
        });
        boton.classList.add('activo');

        const tipo = boton.dataset.tipo;
        ordenActual = 'ninguno';
        document.getElementById('ordenar-precio').classList.remove('activo');
        document.getElementById('ordenar-alfabeticamente').classList.remove('activo');
        filtrarProductos(tipo);
    });
});

document.getElementById('ordenar-precio').addEventListener('click', function () {
    if (ordenActual === 'precio') {
        ordenActual = 'ninguno';
    } else {
        ordenActual = 'precio';
    }

    aplicarFiltrosYOrdenamiento();

    document.getElementById('ordenar-alfabeticamente').classList.remove('activo');
    if (ordenActual === 'precio') {
        document.getElementById('ordenar-precio').classList.add('activo');
    } else {
        document.getElementById('ordenar-precio').classList.remove('activo');
    }
});

document.getElementById('ordenar-alfabeticamente').addEventListener('click', function () {
    if (ordenActual === 'alfabetico') {
        ordenActual = 'ninguno';
    } else {
        ordenActual = 'alfabetico';
    }

    aplicarFiltrosYOrdenamiento();

    document.getElementById('ordenar-precio').classList.remove('activo');
    if (ordenActual === 'alfabetico') {
        document.getElementById('ordenar-alfabeticamente').classList.add('activo');
    } else {
        document.getElementById('ordenar-alfabeticamente').classList.remove('activo');
    }
});

document.getElementById('boton-logo').addEventListener('click', function () {
    localStorage.removeItem('cart');
});

document.getElementById('boton-carrito').addEventListener('click', () => {
    const carrito = JSON.parse(localStorage.getItem('cart')) || {};

    if (Object.keys(carrito).length === 0) {
        Swal.fire({
            icon: 'info',
            title: 'Carrito vacío',
            text: '¡Agregá al menos un producto antes de continuar!',
            confirmButtonColor: '#3b82f6'
        });
    } else {
        window.location.href = 'carrito.html';
    }
});

aplicarFiltrosYOrdenamiento();
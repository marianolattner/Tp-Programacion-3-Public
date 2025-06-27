import { Producto } from './Producto.js';
import { btnSweetAlert } from './functions.js';

const toggleBtn = document.getElementById('menu-toggle');
const navBar = document.getElementById('nav-bar-container');
const btnSiguiente = document.getElementById('siguiente');
const btnAnterior = document.getElementById('anterior');
const contenedor = document.getElementById('productos-contenedor');

const productosPorPagina = 10;
let paginaActual = 0;
let totalProductos = 0;


let filtro = {
    orden: null, 
    tipo: null  
};

toggleBtn.addEventListener('click', () => {
    navBar.classList.toggle('active');
});

btnAnterior.addEventListener('click', () => {
    if (paginaActual <= 0) {
        btnSweetAlert({ title: 'No puede retroceder', icon: 'error' });
        return;
    }
    paginaActual--;
    actualizarVista();
});

btnSiguiente.addEventListener('click', () => {
    if ((paginaActual + 1) * productosPorPagina >= totalProductos) {
        btnSweetAlert({ title: 'No puede avanzar más', icon: 'error' });
        return;
    }
    paginaActual++;
    actualizarVista();
});


document.getElementById('ordenar-alfabeticamente').addEventListener('click', () => {
    if (filtro.orden === "asc") filtro.orden = "desc";
    else if (filtro.orden === "desc") filtro.orden = null;
    else filtro.orden = "asc";
    paginaActual = 0;
    actualizarVista();
});


document.getElementById('ordenar-precio').addEventListener('click', () => {
    if (filtro.orden === "precioAsc") filtro.orden = "precioDesc";
    else if (filtro.orden === "precioDesc") filtro.orden = null;
    else filtro.orden = "precioAsc";
    paginaActual = 0;
    actualizarVista();
});


document.querySelectorAll('.btn-filtro').forEach(btn => {
    btn.addEventListener('click', () => {
        const tipo = btn.getAttribute('data-tipo');
        filtro.tipo = (filtro.tipo === tipo) ? null : tipo;
        paginaActual = 0;
        actualizarVista();
    });
});

function construirRutaAPI() {
    const base = "http://localhost:3000/productos";
    let ruta = "";

    if (filtro.tipo && filtro.orden) {
        ruta = `/traerTodos${capitalize(filtro.tipo)}s/${filtro.orden}`;
    }
   
    else if (filtro.tipo) {
        ruta = `/traerTodos${capitalize(filtro.tipo)}s`;
    }

    else if (filtro.orden) {
        ruta = `/${filtro.orden}`;
    }

    return `${base}${ruta}?page=${paginaActual}&size=${productosPorPagina}`;
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

async function cargarProductos() {
    try {
        const url = construirRutaAPI();
        const res = await fetch(url);
        const datos = await res.json();
        totalProductos = datos.total;

        const productos = datos.categories.map(p =>
            new Producto(p.nombre, p.precio, p.img, p.tipo)
        );

        contenedor.innerHTML = "";
        productos.forEach(p => contenedor.appendChild(p.createHtmlElement()));
    } catch (err) {
        console.error("Error al cargar productos:", err);
    }
}

function actualizarIndicadorPagina() {
    document.getElementById('indicador-pagina').textContent = `Página ${paginaActual + 1}`;
}

function actualizarVista() {
    cargarProductos().then(actualizarIndicadorPagina);
}

document.getElementById('boton-logo').addEventListener('click', () => {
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
                
actualizarVista();

import { Producto } from './Producto.js';
import { btnSweetAlert } from './functions.js';


var paginaActual = 0;
const productosPorPagina = 10;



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

async function cargarProductos(pagina = 0, size = productosPorPagina,parm="/") {
    try {
        const res = await fetch(`http://localhost:3000/productos${parm}?page=${pagina}&size=${size}`);
        const datos = await res.json();

        totalProductos = datos.total;

        console.log(datos)

        productos = datos.categories.map(element =>
            new Producto(element.nombre, element.precio, element.img, element.tipo)
        );

            contenedor.innerHTML = "";
            productos.forEach(function (producto) {
            contenedor.appendChild(producto.createHtmlElement());
    });


    } catch (error) {
        console.error("Error al cargar productos:", error);
    }
}

cargarProductos(paginaActual).then(() => {
    actualizarIndicadorPagina();
});


const contenedor = document.getElementById('productos-contenedor');



cargarProductos(paginaActual, productosPorPagina);


var filtroNormalPrecio = 0;



document.getElementById('ordenar-precio').addEventListener('click', function () {
    if(filtroNormalPrecio === 0){
        cargarProductos(paginaActual, productosPorPagina,"/asc");
        filtroNormalPrecio = 1;
    }else{
        if(filtroNormalPrecio === 1){
            cargarProductos(paginaActual, productosPorPagina,"/desc");
            filtroNormalPrecio = 2;
        }else{
            cargarProductos(paginaActual, productosPorPagina);
            filtroNormalPrecio = 0;
        }
    }
});

var filtroNormal = 0;
document.getElementById('ordenar-alfabeticamente').addEventListener('click', function () {
    if(filtroNormal === 0){
        cargarProductos(paginaActual, productosPorPagina,"/asc");
        filtroNormal = 1;
    }else{
        if(filtroNormal === 1){
            cargarProductos(paginaActual, productosPorPagina,"/desc");
            filtroNormal = 2;
        }else{
            cargarProductos(paginaActual, productosPorPagina);
            filtroNormal = 0;
        }
    }
});

document.getElementById('boton-logo').addEventListener('click', function () {
    localStorage.removeItem('cart');
});

<<<<<<< HEAD
cargarProductos(paginaActual, productosPorPagina);
=======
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
>>>>>>> 7bedc877c20751d592c8fe1afb73f5e9f2abb1d3

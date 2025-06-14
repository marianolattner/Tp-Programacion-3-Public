import { Producto } from './Producto.js';

let paginaActual = 1;
const productosPorPagina = 6;

let ordenActual = 'ninguno';
let tipoFiltroActual = 'todos';

const toggleBtn = document.getElementById('menu-toggle');
const navBar = document.getElementById('nav-bar-container');

toggleBtn.addEventListener('click', function () {
    navBar.classList.toggle('active');
});


var productos = [];


const respuesta = await fetch("http://localhost:3000/productos");
const datos = await respuesta.json();

function getElements(){
    datos.forEach(element => {
        productos.push(new Producto(element.nombre,element.precio,element.img,element.tipo));
    });
}
getElements()
console.log(productos)


/*
const productos = [
    new Producto("Poción de maná", 50, "images/pocion_mana.webp", "item"),
    new Producto("Poción de vida", 50, "images/pocion_vida.webp", "item"),
    new Producto("Pink ward", 75, "images/pink_ward.jpg", "item"),
    new Producto("Poción reutilizable", 150, "images/pota_reutilizable.jpg", "item"),
    new Producto("Sello de oscuridad", 350, "images/dark_seal.jpg", "item"),
    new Producto("Espada larga", 350, "images/long_sword.webp", "item"),
    new Producto("Lágrima de la diosa", 400, "images/tear_of_the_goddess.webp", "item"),
    new Producto("Espada de doran", 450, "images/doran_blade.jpg", "item"),
    new Producto("Escudo de doran", 450, "images/doran_shield.webp", "item"),
    new Producto("Sortija de doran", 450, "images/doran_ring.webp", "item"),
    new Producto("Sacrificar", 450, "images/cull.png", "item"),
    new Producto("Botas de jonia", 900, "images/jonias_boots.webp", "item"),
    new Producto("Botas de hechicero", 1100, "images/sorcerers_boots.webp", "item"),
    new Producto("Botas de berserker", 1100, "images/botas_as.webp", "item"),
    new Producto("Botas de tabi", 1200, "images/tabi_boots.jpg", "item"),
    new Producto("Botas de movilidad", 1200, "images/mobility_boots.webp", "item"),
    new Producto("Botas de mercurio", 1250, "images/mercury_boots.webp", "item"),
    new Producto("Tormento de liandry", 3000, "images/liandry.webp", "item"),
    new Producto("Angel guardián", 3200, "images/ga.webp", "item"),
    new Producto("Espada del rey arruinado", 3200, "images/botrk.webp", "item"),
    new Producto("Reloj de arena de zhonya", 3250, "images/zhonyas.webp", "item"),
    new Producto("Espada sanguinaria", 3400, "images/sanguinaria.jpg", "item"),
    new Producto("Sombrero mortífero de rabadon", 3500, "images/rabadon.jpg", "item"),
    new Producto("Cetro abyssal", 10000, "images/abyssal_scepter.webp", "item"),
    new Producto("Este no es blitzcrank", 5000, "images/este_no_es_blitz.jpg", "skin"),
    new Producto("Astro Teemo", 5000, "images/astro_teemo.jpg", "skin"),
    new Producto("Darius rey de las clavadas", 5000, "images/darius_dunk_master.jpg", "skin"),
    new Producto("Mielzahar", 5000, "images/mielzahar.jpg", "skin"),
    new Producto("Nasus onda espacial", 5000, "images/nasus_onda_espacial.jpg", "skin"),
    new Producto("PinguGaren", 5000, "images/pingu_garen.jpg", "skin"),
    new Producto("Lee sin goleador", 5000, "images/lee_sin_goleador.jpg", "skin")
];
*/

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

aplicarFiltrosYOrdenamiento();


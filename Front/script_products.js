import { Producto } from './Producto.js';


const toggleBtn = document.getElementById('menu-toggle');
const navBar = document.getElementById('nav-bar-container');

toggleBtn.addEventListener('click', () => {
    navBar.classList.toggle('active');
});

const productos = [
    new Producto("Poción de maná", 50, "images/pocion_mana.webp"),
    new Producto("Poción de vida", 50, "images/pocion_vida.webp"),
    new Producto("Pink ward", 75, "images/pink_ward.jpg"),
    new Producto("Poción reutilizable", 150, "images/pota_reutilizable.jpg"),
    new Producto("Sello de oscuridad", 350, "images/dark_seal.jpg"),
    new Producto("Espada larga", 350, "images/long_sword.webp"),
    new Producto("Lágrima de la diosa", 400, "images/tear_of_the_goddess.webp"),
    new Producto("Espada de doran", 450, "images/doran_blade.jpg"),
    new Producto("Escudo de doran", 450, "images/doran_shield.webp"),
    new Producto("Sortija de doran", 450, "images/doran_ring.webp"),
    new Producto("Sacrificar", 450, "images/cull.png"),
    new Producto("Botas de jonia", 900, "images/jonias_boots.webp"),
    new Producto("Botas de hechicero", 1100, "images/sorcerers_boots.webp"),
    new Producto("Botas de berserker", 1100, "images/botas_as.webp"),
    new Producto("Botas de tabi", 1200, "images/tabi_boots.jpg"),
    new Producto("Botas de movilidad", 1200, "images/mobility_boots.webp"),
    new Producto("Botas de mercurio", 1250, "images/mercury_boots.webp"),
    new Producto("Tormento de liandry", 3000, "images/liandry.webp"),
    new Producto("Angel guardián", 3200, "images/ga.webp"),
    new Producto("Espada del rey arruinado", 3200, "images/botrk.webp"),
    new Producto("Reloj de arena de zhonya", 3250, "images/zhonyas.webp"),
    new Producto("Espada sanguinaria", 3400, "images/sanguinaria.jpg"),
    new Producto("Sombrero mortífero de rabadon", 3500, "images/rabadon.jpg"),
    new Producto("Cetro abyssal", 10000, "images/abyssal_scepter.webp"),
];

const contenedor = document.getElementById('productos-contenedor');
productos.forEach(producto => {
    contenedor.appendChild(producto.createHtmlElement());
});
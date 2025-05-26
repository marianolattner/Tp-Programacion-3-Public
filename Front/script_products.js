import { Producto } from './Producto.js';


const toggleBtn = document.getElementById('menu-toggle');
const navBar = document.getElementById('nav-bar-container');

toggleBtn.addEventListener('click', () => {
    navBar.classList.toggle('active');
});

const productos = [
    new Producto("Pocion de energía", 5000, "images/pocion_energia.jpg"),
    new Producto("Pocion de maná", 2500, "images/pocion_mana.webp"),
    new Producto("Pocion de vida", 3000, "images/pocion_vida.webp"),
    new Producto("Pocion de fuego", 3700, "images/pocion_fuego.webp")
];

// Mostrar los productos en el contenedor
const contenedor = document.getElementById('productos-contenedor');
productos.forEach(producto => {
    contenedor.appendChild(producto.createHtmlElement());
});
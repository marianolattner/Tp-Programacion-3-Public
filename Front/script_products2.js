
import { Ticket } from './Ticket.js';


const toggleBtn = document.getElementById('menu-toggle');
const navBar = document.getElementById('nav-bar-container');

toggleBtn.addEventListener('click', () => {
    navBar.classList.toggle('active');
});

const productos = [
    new Ticket("Poción de maná", 50, "images/pocion_mana.webp",3),
    new Ticket("Poción de vida", 50, "images/pocion_vida.webp",11),
    new Ticket("Pink ward", 75, "images/pink_ward.jpg",47),
    new Ticket("Angel guardián", 3200, "images/ga.webp",5),
    new Ticket("Espada del rey arruinado", 3200, "images/botrk.webp",88),
    new Ticket("Reloj de arena de zhonya", 3250, "images/zhonyas.webp",1),
    new Ticket("Espada sanguinaria", 3400, "images/sanguinaria.jpg",3),
    new Ticket("Sombrero mortífero de rabadon", 3500, "images/rabadon.jpg",1),
    new Ticket("Cetro abyssal", 10000, "images/abyssal_scepter.webp",9)
];

const contenedor = document.getElementById('productos-contenedor');
productos.forEach(producto => {
    contenedor.appendChild(producto.createHtmlElement());
});
// function traerBolas() {

//     const contenedor = document.getElementById("ball-principal");
//     const position = [0,300,600,900,1200,1500,1800,2100];
//     for (let i = 0; i < position.length ; i++) {
//         contenedor.appendChild(createHtmlElement(position[i]));
//     }
// }
    
    
    
// function createHtmlElement(position){
//     const contenedor = document.createElement("img");
//     contenedor.classList.add("ball");
//     contenedor.style.position = "absolute";
//     contenedor.style.left = `${position}px`;
//     contenedor.src=`./images/${getRandomInt(20)}.png`;
//     contenedor.alt ="";
    
//     return contenedor;

// }


// traerBolas();

// function getRandomInt(max) {
//   return Math.floor(Math.random() * max);
// }


function traerBolas() {

    const contenedor = document.getElementById("ball-principal");
<<<<<<< HEAD
    const position = [200,800,1400];
    for (let i = 0; i < position.length ; i++) {
=======
    const position = [0, 300, 600, 900, 1200, 1500, 1800, 2100];
    for (let i = 0; i < position.length; i++) {
>>>>>>> b1ac6c5eebefe8c31be5fdd6db00d6b882eecf8f
        contenedor.appendChild(createHtmlElement(position[i]));
    }
}



function createHtmlElement(position) {
    const contenedor = document.createElement("img");
    contenedor.classList.add("ball");
    contenedor.style.position = "absolute";
    contenedor.style.left = `${position}px`;
<<<<<<< HEAD
    contenedor.src=`./images/pocion_vida.webp`;
    
=======
    contenedor.src = `./images/${getRandomInt(20)}.png`;

>>>>>>> b1ac6c5eebefe8c31be5fdd6db00d6b882eecf8f
    return contenedor;

}


traerBolas();

<<<<<<< HEAD
=======
function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}
>>>>>>> b1ac6c5eebefe8c31be5fdd6db00d6b882eecf8f

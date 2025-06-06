export class Carrito {
    constructor(titulo, precio, imagen,cantidad) {
        this.titulo = titulo;
        this.precio = precio;
        this.imagen = imagen;
        this.cantidad = cantidad;
    }

    createHtmlElement() {
        const div = document.getElementById('table');
        
        const tbody = document.createElement('tbody');
        div.appendChild(tbody);

        const tr = document.createElement('tr');
       
        tbody.appendChild(tr);


        const td = document.createElement('td');
        td.textContent = this.titulo ;
        td.className = 'tdNombre';
        tr.appendChild(td);

        const td3 = document.createElement('td');
        td3.textContent = this.precio * this.cantidad;
        td3.className = 'tdTotal';
        tr.appendChild(td3);

        const td4 = document.createElement('td');
        const p = document.createElement('p');
        td4.append(p);
        p.textContent = this.cantidad;
        td4.className = 'tdCantidad';


        tr.appendChild(td4);
        
        
        const btnSumar = document.createElement('button');
        btnSumar.textContent = '+';
        btnSumar.className = 'btn btn-success';
        td4.append(btnSumar);
        
        const btnRestar = document.createElement('button');
        btnRestar.textContent = '-';
        btnRestar.className = 'btn btn-danger';
        td4.append(btnRestar);

        const coinImg = document.createElement('img');
        coinImg.src = 'images/coins.png';
        coinImg.alt = 'Moneda';
        coinImg.className = 'icono-moneda';  

        
        
        
        td3.appendChild(coinImg);
        
        const img = document.createElement('img');
        img.src = this.imagen;
        img.alt = `Imagen de ${this.titulo}`;
        img.className = 'ball';
        td.append(img);
        

        const td2 = document.createElement('td');
        td2.textContent = this.precio ;
        td2.className = 'tdPrecio';
        tr.appendChild(td2);



        const coinImg2 = document.createElement('img');
        coinImg2.src = 'images/coins.png';
        coinImg2.alt = 'Moneda';
        coinImg2.className = 'icono-moneda';  
        
        td2.appendChild(coinImg2);



 
        return div;
    }
}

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
        tr.appendChild(td);

        const td2 = document.createElement('td');
        td2.textContent = this.precio ;
        tr.appendChild(td2);

        const td3 = document.createElement('td');
        td3.textContent = this.precio * this.cantidad;
        tr.appendChild(td3);


        const coinImg = document.createElement('img');
        coinImg.src = 'images/coins.png';
        coinImg.alt = 'Moneda';
        coinImg.className = 'icono-moneda';  

        td3.appendChild(coinImg);


        
        const td6 = document.createElement('td');
        tr.appendChild(td6);
        
        const img = document.createElement('img');
        img.src = this.imagen;
        img.alt = `Imagen de ${this.titulo}`;
        img.className = 'ball';
        td6.append(img);

        const td4 = document.createElement('td');
        td4.textContent = this.cantidad;
        tr.appendChild(td4);

        const td5 = document.createElement('td');
        td5.className = 'btn-table';
        tr.appendChild(td5);



        const btnRestar = document.createElement('button');
        btnRestar.textContent = '-';
        btnRestar.className = 'btn btn-danger';
        td5.append(btnRestar);

        const btnSumar = document.createElement('button');
        btnSumar.textContent = '+';
        btnSumar.className = 'btn btn-success';
        td5.append(btnSumar);


 
        return div;
    }
}

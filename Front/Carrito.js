document.addEventListener("DOMContentLoaded", () => {
  const carritoContent = document.getElementById("productos-contenedor");
  const totalAmount = document.getElementById("total-amount");

  const cart = JSON.parse(localStorage.getItem("cart")) || {};

  if (Object.keys(cart).length === 0) {
    carritoContent.innerHTML = "<p>El carrito está vacío.</p>";
    return;
  }

  let total = 0;

  Object.values(cart).forEach((producto) => {
    const { titulo, precio, cantidad, imagen } = producto;
    const subtotal = precio * cantidad;
    total += subtotal;

    const item = document.getElementById("table");
    

    const tbody = document.createElement("tbody");
    item.appendChild(tbody);

    const tr = document.createElement("tr");

    tbody.appendChild(tr);



    const td = document.createElement("td");
    td.textContent = titulo;
    td.className = "tdNombre";
    tr.appendChild(td);
    //td.style = "width:50px;";

    const img = document.createElement("img");
    img.src = imagen;
    img.alt = `Imagen de ${titulo}`;
    img.className = "ball";
    td.append(img);

    const td3 = document.createElement("td");
    td3.textContent = precio * cantidad;
    td3.className = "tdTotal";
    td3.style = "width:50px;text-align:center;";
    tr.appendChild(td3);

    const td4 = document.createElement("td");
    const p = document.createElement("p");
    td4.append(p);
    p.textContent = cantidad;
    td4.className = "tdCantidad";
    td4.style = "width:10px;text-align:center;";


    tr.appendChild(td4);

    const btnSumar = document.createElement("button");
    btnSumar.textContent = "+";
    btnSumar.className = "btn btn-contador btn-plus'";
    btnSumar.style = "background:#ea7320;color:white;padding:20px;";
    td4.append(btnSumar);



    btnSumar.addEventListener('click', () => {
        td4.textContent = String(parseInt(td4.textContent) + 1);
    });


    const btnRestar = document.createElement("button");
    btnRestar.textContent = "-";
    btnRestar.className = "btn";
    btnRestar.style = "background:#ea7320;color:white;padding:20px;margin-left:15px";
    td4.append(btnRestar);

    btnRestar.addEventListener('click', () => {
    let current = parseInt(td4.textContent);
    if (current > 0) {
        td4.textContent = String(current - 1);
        updateCartItem(this.titulo, current - 1);
    }
});


    const coinImg = document.createElement("img");
    coinImg.src = "images/coins.png";
    coinImg.alt = "Moneda";
    coinImg.className = "icono-moneda";

    td3.appendChild(coinImg);



    const td2 = document.createElement("td");
    td2.textContent = precio;
    td2.className = "tdPrecio";
    td2.style = "width:50px;";    
    tr.appendChild(td2);

    const coinImg2 = document.createElement("img");
    coinImg2.src = "images/coins.png";
    coinImg2.alt = "Moneda";
    coinImg2.className = "icono-moneda";


    btnSumar.addEventListener('click', () => {
        const quantity = parseInt(td4.textContent);
        if (quantity > 0) {
            updateCartItem(this.titulo, quantity);
            Toastify({
                text: `${this.titulo} agregado al carrito`,
                duration: 3000,
                gravity: "top",
                position: "right",
                backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)"
            }).showToast();
        }
    });

    td2.appendChild(coinImg2);

    const updateCartItem = (title, quantity) => {
        const cart = JSON.parse(localStorage.getItem('cart')) || {};

        if (quantity > 0) {
            cart[title] = {
                titulo: this.titulo,
                precio: this.precio,
                imagen: this.imagen,
                tipo: this.tipo,
                cantidad: quantity
            };
        } else {
            delete cart[title];
        }
        localStorage.setItem('cart', JSON.stringify(cart));
    };




  carritoContent.appendChild(item);


  });

  totalAmount.textContent += total;
});

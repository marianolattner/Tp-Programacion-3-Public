const express = require("express");
const app = express();

const path = require("path");
const Producto = require("./models/productos.model");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, 'public')));

app.get("/admin/dashboard", async (req, res) => {
  try {
    const products = await Producto.findAll();
    res.render("dashboard", { products });
  } catch (error) {
    res.status(500).send("Error al cargar el dashboard");
  }
});

app.get("/admin/products/add", (req, res) => {
  res.render("agregar");
});


const dotenv = require("dotenv");
dotenv.config();

//cors

const cors = require('cors');
app.use(cors({ origin: process.env.FRONT_HOST }));

//bodyparser
const bodyParser = require("body-parser");
app.use(bodyParser.json());


// traer enrutadores
const productoRouter = require("./routes/productos.routes");
const ventaRouter = require("./routes/ventas.routes");
const usuarioRouter = require("./routes/usuarios.routes");


// Utilizo los enrutadores
app.use("/ventas", ventaRouter);
app.use("/productos", productoRouter);
app.use("/usuarios", usuarioRouter);

//Relaciones

require("./models/relaciones");



app.listen(3000, () => {
  console.log("Levantó súper bien");
});

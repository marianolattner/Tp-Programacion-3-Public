const express = require("express");
const app = express();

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

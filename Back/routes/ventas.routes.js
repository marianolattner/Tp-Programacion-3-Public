const express = require("express");
const router = express.Router();
const VentaController = require("../controllers/ventas.controller");

// No hace falta escribir /motos, eso se define en la app.
router.get("/", VentaController.traerTodos);

router.get("/:id", VentaController.traerPorId);

router.post("/", VentaController.crear);

router.put("/:id", VentaController.modificar);

router.delete("/:id", VentaController.eliminar);

module.exports = router;

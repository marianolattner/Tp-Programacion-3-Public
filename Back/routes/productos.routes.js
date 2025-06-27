const express = require("express");
const router = express.Router();
const ProductoController = require("../controllers/productos.controller");


router.get("/", ProductoController.traerTodos);

router.get("/asc", ProductoController.traerTodosAsc);

router.get("/desc", ProductoController.traerTodosDesc);

router.get("/precioAsc", ProductoController.traerTodosPrecioAsc);

router.get("/precioDesc", ProductoController.traerTodosPrecioDesc);

router.get("/:id", ProductoController.traerPorId);

router.post("/", ProductoController.crear);

router.put("/:id", ProductoController.modificar);

router.delete("/:id", ProductoController.eliminar);

router.post("/desactivar/:id", ProductoController.desactivar);
router.post("/activar/:id", ProductoController.activar);

module.exports = router;

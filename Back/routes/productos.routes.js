const express = require("express");
const router = express.Router();
const ProductoController = require("../controllers/productos.controller");
const upload = require("../middlewares/multer");

router.get("/", ProductoController.traerTodos);

router.get("/asc", ProductoController.traerTodosAsc);

router.get("/desc", ProductoController.traerTodosDesc);

router.get("/precioAsc", ProductoController.traerTodosPrecioAsc);

router.get("/precioDesc", ProductoController.traerTodosPrecioDesc);

router.get("/traerTodosItems", ProductoController.traerTodosItems);

router.get("/traerTodosSkins", ProductoController.traerTodosSkins);

router.get("/:id", ProductoController.traerPorId);

router.post("/", upload.single("img"), ProductoController.crear);

router.post("/edit/:id", upload.single("img"), ProductoController.modificar);
router.delete("/:id", ProductoController.eliminar);
router.post("/desactivar/:id", ProductoController.desactivar);
router.post("/activar/:id", ProductoController.activar);
router.get("/edit/:id", ProductoController.renderEditar);


module.exports = router;

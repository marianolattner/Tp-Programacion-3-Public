const express = require("express");
const router = express.Router();
const UsuarioController = require("../controllers/usuarios.controller");


router.get("/", UsuarioController.traerTodos);

router.get("/:id", UsuarioController.traerPorId);

router.post("/", UsuarioController.crear);

router.put("/:id", UsuarioController.modificar);

router.delete("/:id", UsuarioController.eliminar);

router.post("/login", UsuarioController.login);

module.exports = router;










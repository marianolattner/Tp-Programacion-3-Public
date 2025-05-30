const express = require("express");
const router = express.Router();


router.get("/", (req, res) => {
  res.send("GET de Productos");
});
router.get("/:id", (req, res) => {
  res.send("GET por ID de Productos");
});
router.post("/", (req, res) => {
  res.send("POST de Productos");
});
router.put("/", (req, res) => {
  res.send("PUT de Productos");
});
router.patch("/", (req, res) => {
  res.send("PATCH de Productos");
});
router.delete("/", (req, res) => {
  res.send("DELETE de Productos");
});

module.exports = router;

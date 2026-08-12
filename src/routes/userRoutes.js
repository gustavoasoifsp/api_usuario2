const express = require("express");
const router = express.Router();

const controller = require("../controllers/userController");

router.get("/users", controller.listar);
router.post("/users", controller.criar);
router.put("/users/:id", controller.atualizar);
router.delete("/users/:id", controller.remover);

module.exports = router;

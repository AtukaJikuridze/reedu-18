const { Router } = require("express");

const {
  fetchAllProduct,
  addProduct,
  deleteProduct,
  editProduct,
} = require("./products.service");

const productRoute = Router();

productRoute.get("/", fetchAllProduct);

productRoute.post("/", addProduct);

productRoute.delete("/:id", deleteProduct);

productRoute.put("/:id", editProduct);

module.exports = productRoute;

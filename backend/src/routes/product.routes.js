import { Router } from "express";
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controllers.js";

const route = Router();

// get all products
route.get("/products", getAllProducts);
// get product by id
route.get("/products/:id", getProductById);
// create Products
route.post("/products", createProduct);
// update Products
route.put("/products/:id", updateProduct);
// delete Products
route.delete("/products/:id", deleteProduct);

export default route;

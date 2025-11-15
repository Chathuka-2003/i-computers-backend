import express from "express";
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from "../controllers/productController.js";

const productRouter = express.Router();

// GET all products
productRouter.get("/", getAllProducts);

productRouter.get("/:productID",getProductById);

// POST new product
productRouter.post("/create", createProduct);

productRouter.delete("/:productID",deleteProduct);

productRouter.put("/:productID",updateProduct);

export default productRouter;

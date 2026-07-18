import Product from "../models/Product.js";
import { isAdmin } from "./userController.js"; // Make sure userController.js exports isAdmin properly

// Create a new product
export function createProduct(req, res) {
  // Check if user is admin 
  if (!isAdmin(req)) {
    res.status(403).json({
      message: "forbidden",
    });
    return;
  }

  // Create new Product instance
  const product = new Product(req.body);

  // Save product to MongoDB ,
  product
    .save()
    .then(() => {
      res.json({
        message: "Product created successfully",
      });
    })
    .catch((error) => {
      res.status(500).json({
        message: "Error creating product",
        error: error.message,
      });
    });
}

// Get all products
export async function getAllProducts(req, res) {
  try {
    if (isAdmin(req)) {
      // Admin: See all products
      const products = await Product.find();
      return res.json(products);
    } else {
      // User: See only available products
      const products = await Product.find({ isAvailable: "true" });
      return res.json(products);
    }
  } catch (error) {
    res.status(500).json({
      message: "Error fetching products",
      error: error.message,
    });
  }
}




export async function deleteProduct(req, res) {
  try {
    if (!isAdmin(req)) {
      return res.status(403).json({
        message: "Only admin can delete product",
      });
    }

    const productID = req.params.productID || req.body.productID;

    if (!productID) {
      return res.status(400).json({
        message: "Product ID is required",
      });
    }

    const result = await Product.deleteOne({ productID });

    if (result.deletedCount === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json({
      message: "Product deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: "Error deleting product",
      error: error.message,
    });
  }
}




export async function updateProduct(req, res) {
  try {
    if (!isAdmin(req)) {
      return res.status(403).json({
        message: "Only admin can update products",
      });
    }

    const productID = req.params.productID;

    if (!productID) {
      return res.status(400).json({
        message: "Product ID is required",
      });
    }

    const result = await Product.updateOne({ productID }, req.body);

    if (result.matchedCount === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json({
      message: "Product updated successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: "Error updating product",
      error: error.message,
    });
  }
}




export async function getProductById(req, res) {
  try {
    const productID = req.params.productID;

    const product = await Product.findOne({ productID });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json(product);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching product",
      error: error.message,
    });
  }
}

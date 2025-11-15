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

  // Save product to MongoDB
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
export function getAllProducts(req, res) {
  if (isAdmin(req)) {
    // Admin can see all products
    Product.find()
      .then((products) => {
        res.json(products);
      })
      .catch((error) => {
        res.status(500).json({
          message: "Error fetching products",
          error: error.message,
        });
      });
  } else {
    // Regular users see only available products
    Product.find({ isAvailable: "true" })
      .then((products) => {
        res.json(products);
      })
      .catch((error) => {
        res.status(500).json({
          message: "Error fetching products",
          error: error.message,
        });
      });
  }
}

export function deleteProduct(req, res) {
  if (!isAdmin(req)) {
    res.status(403).json({
      message: "Only admin can delete product",
    });
    return;
  }

  // Either take from URL param or body
  const productID = req.params.productID || req.body.productID;

  if (!productID) {
    res.status(400).json({
      message: "Product ID is required",
    });
    return;
  }

  Product.deleteOne({ productID: productID })
    .then((result) => {
      if (result.deletedCount === 0) {
        res.status(404).json({
          message: "Product not found",
        });
      } else {
        res.json({
          message: "Product deleted successfully",
        });
      }
    })
    .catch((error) => {
      res.status(500).json({
        message: "Error deleting product",
        error: error.message,
      });
    });
}

export function updateProduct(req,res){
    if(!isAdmin(req)){
        res.status(403).json({
            message : "Only admin can update products"
        })
        return
    }
    const productID = req.params.productID

    Product.updateOne({productID : productID},req.body).then(
        ()=>{
            res.json({
                message : "Product updated successully"
            })
        }
    )
}

export function getProductById(req,res){
    const productID = req.params.productID

    Product.findOne({productID : productID}).then(
        (product)=>{
            if (product == null){
                res.status(404).json({
                    message : "Product not found"
                })
            }
            else{
                res.json(product)
            }
        }
    ).catch(
        (error)=>{
            res.status(500).json({
                message : "Error fetching product",
                error : error.message
            })
        }
    )
}
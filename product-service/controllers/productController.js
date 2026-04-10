const Product = require("../models/productModel");

// Add Product
exports.addProduct = async (req, res) => {
  try {
    const { name, price, image } = req.body;

    const product = new Product({ name, price, image });
    await product.save();

    res.status(201).json({ message: "Product added" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
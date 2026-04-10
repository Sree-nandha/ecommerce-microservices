const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: String,
  productName: String,
  price: Number,
});

module.exports = mongoose.model("Order", orderSchema);
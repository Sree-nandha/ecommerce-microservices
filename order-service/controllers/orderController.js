const Order = require("../models/orderModel");

// Place Order
exports.placeOrder = async (req, res) => {
  try {
    const { userId, productName, price } = req.body;

    const order = new Order({ userId, productName, price });
    await order.save();

    res.status(201).json({ message: "Order placed successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const Order = require('../models/Order'); 

// Get all orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Create a new order
exports.createOrder = async (req, res) => {
  const { orderId, valueRs, assignedRoute, deliveryTimestamp } = req.body;

  // Input validation
  if (!orderId || !valueRs || !assignedRoute || !deliveryTimestamp) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const newOrder = new Order({ orderId, valueRs, assignedRoute, deliveryTimestamp });
    await newOrder.save();
    res.status(201).json(newOrder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update an existing order
exports.updateOrder = async (req, res) => {
  const { id } = req.params;
  const { orderId, valueRs, assignedRoute, deliveryTimestamp } = req.body;

  // Input validation
  if (!orderId || !valueRs || !assignedRoute || !deliveryTimestamp) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const updatedOrder = await Order.findByIdAndUpdate(id, { orderId, valueRs, assignedRoute, deliveryTimestamp }, { new: true });
    if (!updatedOrder) {
      return res.status(404).json({ error: 'Order not found.' });
    }
    res.status(200).json(updatedOrder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete an order
exports.deleteOrder = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedOrder = await Order.findByIdAndDelete(id);
    if (!deletedOrder) {
      return res.status(404).json({ error: 'Order not found.' });
    }
    res.status(200).json({ message: 'Order deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

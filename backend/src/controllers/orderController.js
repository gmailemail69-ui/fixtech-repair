import Order from '../models/Order.js';

export const createOrder = async (req, res) => {
  try {
    const { deviceType, brand, model, issue, address } = req.body;
    
    const order = await Order.create({
      user: req.user.id,
      orderId: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      deviceType,
      brand,
      model,
      issue,
      address,
      price: 2500 + Math.floor(Math.random() * 6000)
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
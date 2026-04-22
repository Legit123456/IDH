import Order from '../models/Order.js';

const submitOrder = async (req, res) => {
  try {
    const { serviceType, projectBrief } = req.body;

    const order = await Order.create({
      userId: req.user._id,
      serviceType,
      projectBrief,
      status: 'Pending'
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {
  submitOrder,
  getMyOrders,
};

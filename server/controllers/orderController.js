import Order from "models/Order.js";

export const createOrder = async (req, res) => {
  const { items, totalPrice } = req.body;
  const order = new Order({ user: req.user._id, items, totalPrice });
  const created = await order.save();
  res.status(201).json(created);
};

export const getUserOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate(
    "items.product"
  );
  res.json(orders);
};

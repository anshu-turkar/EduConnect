const mongoose = require('mongoose');
const Product = require('../models/products');
const Order = require('../models/orders');

const createOrder = async (req, res) => {
  const { productId, fullName, phone, address, city, state, pincode } = req.body;
  const fields = [fullName, phone, address, city, state, pincode];

  if (!mongoose.isValidObjectId(productId) || fields.some((field) => !String(field || '').trim())) {
    return res.status(400).json({ message: 'Complete all delivery details.' });
  }

  try {
    const product = await Product.findOne({
      _id: productId,
      status: { $ne: 'Sold' },
      owner: { $ne: req.session.userId }
    });

    if (!product) {
      return res.status(404).json({
        message: 'This product is unavailable or belongs to you.'
      });
    }

    const order = await Order.create({
      product: product._id,
      buyer: req.session.userId,
      seller: product.owner,
      productName: product.name,
      price: product.price,
      deliveryDetails: {
        fullName: String(fullName).trim(),
        phone: String(phone).trim(),
        address: String(address).trim(),
        city: String(city).trim(),
        state: String(state).trim(),
        pincode: String(pincode).trim()
      },
      paymentMethod: 'Cash on Delivery'
    });

    product.status = 'Sold';
    product.buyer = req.session.userId;
    await product.save();

    res.status(201).json({
      message: 'Order confirmed successfully.',
      order
    });
  } catch (error) {
    console.error('Unable to create order:', error);
    res.status(500).json({ message: 'Unable to confirm this order.' });
  }
};

module.exports = { createOrder };

const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Product = require('../models/products');

const removeUploadedFile = (file) => {
  if (!file) return;

  fs.unlink(file.path, (error) => {
    if (error) {
      console.error('Unable to remove uploaded product image:', error);
    }
  });
};

const removeStoredImage = (imageUrl) => {
  if (!imageUrl || !imageUrl.startsWith('/uploads/')) return;
  const filePath = path.join(__dirname, '..', 'uploads', path.basename(imageUrl));
  fs.unlink(filePath, (error) => {
    if (error) console.error('Unable to remove old product image:', error);
  });
};

const createProduct = async (req, res) => {
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const category = typeof req.body.category === 'string' ? req.body.category.trim() : '';
  const condition = typeof req.body.condition === 'string' ? req.body.condition.trim() : '';
  const type = typeof req.body.type === 'string' ? req.body.type.trim() : '';
  const description = typeof req.body.description === 'string' ? req.body.description.trim() : '';
  const phone = typeof req.body.phone === 'string' ? req.body.phone.trim() : '';
  const price = typeof req.body.price === 'string' ? req.body.price.trim() : '';
  const parsedPrice = Number(price);

  if (!name || !category || !condition || !type || !description || !phone ||
      !price || !Number.isFinite(parsedPrice) || parsedPrice < 0 || !req.file) {
    removeUploadedFile(req.file);
    return res.status(400).json({
      message: 'Complete all product fields and upload a valid image.'
    });
  }

  try {
    const product = await Product.create({
      name,
      category,
      price: parsedPrice,
      condition,
      type,
      description,
      phone,
      imageUrl: `/uploads/${req.file.filename}`,
      owner: req.session.userId
    });

    res.status(201).json({
      message: 'Product posted successfully.',
      product
    });
  } catch (error) {
    removeUploadedFile(req.file);
    console.error('Unable to save product:', error);
    res.status(500).json({
      message: 'Unable to save this product.'
    });
  }
};

const getProducts = async (req, res) => {
  try {
    const categoryParam = typeof req.query.category === 'string' ? req.query.category.trim() : '';
    let allProducts = await Product.find({ status: { $ne: 'Sold' } }).sort({ createdAt: -1 });

    if (categoryParam) {
      const categories = categoryParam
        .split(',')
        .map((category) => category.trim())
        .filter(Boolean)
        .map((category) => category.toLowerCase());

      if (categories.length > 0) {
        allProducts = allProducts.filter((product) =>
          categories.includes(String(product.category || '').trim().toLowerCase())
        );
      }
    }

    const products = allProducts;
    res.status(200).json({ products });
  } catch (error) {
    console.error('Unable to fetch products:', error);
    res.status(500).json({
      message: 'Unable to load products.'
    });
  }
};

const getMyProducts = async (req, res) => {
  try {
    const products = await Product.find({ owner: req.session.userId }).sort({ createdAt: -1 });
    res.status(200).json({ products });
  } catch (error) {
    console.error('Unable to fetch your products:', error);
    res.status(500).json({
      message: 'Unable to load your products.'
    });
  }
};

const getProduct = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: 'Product not found.' });
  }

  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }
    res.status(200).json({ product });
  } catch (error) {
    console.error('Unable to fetch product:', error);
    res.status(500).json({
      message: 'Unable to load this product.'
    });
  }
};

const updateProduct = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    removeUploadedFile(req.file);
    return res.status(404).json({ message: 'Product not found.' });
  }

  const fields = ['name', 'category', 'condition', 'type', 'description', 'phone', 'price'];
  try {
    const product = await Product.findOne({ _id: req.params.id, owner: req.session.userId });
    if (!product) {
      removeUploadedFile(req.file);
      return res.status(404).json({ message: 'Product not found or you cannot edit it.' });
    }

    const changedValues = {};
    fields.forEach((field) => {
      if (typeof req.body[field] !== 'string') return;

      const submittedValue = req.body[field].trim();
      if (!submittedValue) return;

      if (field === 'price') {
        const parsedPrice = Number(submittedValue);
        if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
          removeUploadedFile(req.file);
          throw new Error('INVALID_PRICE');
        }
        if (parsedPrice !== product.price) changedValues.price = parsedPrice;
        return;
      }

      if (String(submittedValue) !== String(product[field] ?? '')) {
        changedValues[field] = submittedValue;
      }
    });

    if (Object.keys(changedValues).length === 0 && !req.file) {
      return res.status(200).json({
        message: 'No changes to save.',
        product
      });
    }

    const oldImageUrl = product.imageUrl;
    Object.assign(product, changedValues);
    if (req.file) product.imageUrl = `/uploads/${req.file.filename}`;

    await product.save();
    if (req.file) removeStoredImage(oldImageUrl);

    res.status(200).json({ message: 'Product updated successfully.', product });
  } catch (error) {
    removeUploadedFile(req.file);
    if (error.message === 'INVALID_PRICE') {
      return res.status(400).json({ message: 'Enter a valid product price.' });
    }
    console.error('Unable to update product:', error);
    res.status(500).json({ message: 'Unable to update this product.' });
  }
};

const deleteProduct = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: 'Product not found.' });
  }

  try {
    const product = await Product.findOneAndDelete({
      _id: req.params.id,
      owner: req.session.userId
    });
    if (!product) {
      return res.status(404).json({ message: 'Product not found or you cannot delete it.' });
    }

    removeStoredImage(product.imageUrl);
    res.status(200).json({ message: 'Product deleted successfully.' });
  } catch (error) {
    console.error('Unable to delete product:', error);
    res.status(500).json({ message: 'Unable to delete this product.' });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getMyProducts,
  getProduct,
  updateProduct,
  deleteProduct
};

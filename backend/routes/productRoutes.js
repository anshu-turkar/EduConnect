const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const productImageUpload = require('../middleware/productImageUpload');
const {
  createProduct,
  getProducts,
  getMyProducts,
  getProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');

router.get('/', getProducts);
router.post('/', authMiddleware, productImageUpload, createProduct);
router.get('/mine', authMiddleware, getMyProducts);
router.put('/:id', authMiddleware, productImageUpload, updateProduct);
router.delete('/:id', authMiddleware, deleteProduct);
router.get('/:id', getProduct);

module.exports = router;

const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const listingImageUpload = require('../middleware/listingImageUpload');
const {
  createRoom,
  deleteRoom,
  getMyRooms,
  getRoom,
  getRooms,
  updateRoom
} = require('../controllers/roomController');

const router = express.Router();

router.get('/', getRooms);
router.post('/', authMiddleware, listingImageUpload, createRoom);
router.get('/mine', authMiddleware, getMyRooms);
router.put('/:id', authMiddleware, listingImageUpload, updateRoom);
router.delete('/:id', authMiddleware, deleteRoom);
router.get('/:id', getRoom);

module.exports = router;

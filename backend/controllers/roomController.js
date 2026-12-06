const mongoose = require('mongoose');
const Room = require('../models/rooms');
const {
  getUploadedImageUrls,
  isValidContactNumber,
  parseFacilities,
  removeStoredImages,
  removeUploadedFiles
} = require('./listingHelpers');

const roomTypes = ['Single', 'Sharing', 'PG'];
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const readRoomFields = (body) => {
  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const location = typeof body.location === 'string' ? body.location.trim() : '';
  const roomType = typeof body.roomType === 'string' ? body.roomType.trim() : '';
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  const contactNumber = typeof body.contactNumber === 'string' ? body.contactNumber.trim() : '';
  const monthlyRent = Number(body.monthlyRent);
  const availableSeats = Number(body.availableSeats);

  if (!title || title.length > 100 || !location || location.length > 120 ||
      !roomTypes.includes(roomType) || !description || description.length > 2000 ||
      !isValidContactNumber(contactNumber) || body.monthlyRent === '' ||
      !Number.isFinite(monthlyRent) || monthlyRent < 0 ||
      body.availableSeats === '' || !Number.isInteger(availableSeats) || availableSeats < 0) {
    return null;
  }

  return {
    title,
    monthlyRent,
    location,
    roomType,
    availableSeats,
    facilities: parseFacilities(body.facilities),
    description,
    contactNumber
  };
};

const createRoom = async (req, res) => {
  const fields = readRoomFields(req.body);
  if (!fields || !req.files?.length) {
    removeUploadedFiles(req.files);
    return res.status(400).json({ message: 'Complete all room fields and upload at least one valid image.' });
  }

  try {
    const room = await Room.create({
      ...fields,
      images: getUploadedImageUrls(req.files),
      owner: req.session.userId
    });
    res.status(201).json({ message: 'Room posted successfully.', room });
  } catch (error) {
    removeUploadedFiles(req.files);
    console.error('Unable to save room:', error);
    res.status(500).json({ message: 'Unable to save this room.' });
  }
};

const getRooms = async (req, res) => {
  const query = {};
  const location = typeof req.query.location === 'string' ? req.query.location.trim() : '';
  const roomType = typeof req.query.roomType === 'string' ? req.query.roomType : '';
  const availability = typeof req.query.availability === 'string' ? req.query.availability : '';

  if (location) query.location = { $regex: escapeRegex(location), $options: 'i' };
  if (roomType && roomTypes.includes(roomType)) query.roomType = roomType;
  if (availability === 'available') query.availableSeats = { $gt: 0 };
  if (availability === 'full') query.availableSeats = 0;

  if (req.query.maxRent !== undefined && req.query.maxRent !== '') {
    const maxRent = Number(req.query.maxRent);
    if (!Number.isFinite(maxRent) || maxRent < 0) {
      return res.status(400).json({ message: 'Enter a valid maximum rent.' });
    }
    query.monthlyRent = { $lte: maxRent };
  }

  try {
    const rooms = await Room.find(query).sort({ createdAt: -1 });
    res.status(200).json({ rooms });
  } catch (error) {
    console.error('Unable to fetch rooms:', error);
    res.status(500).json({ message: 'Unable to load rooms.' });
  }
};

const getMyRooms = async (req, res) => {
  try {
    const rooms = await Room.find({ owner: req.session.userId }).sort({ createdAt: -1 });
    res.status(200).json({ rooms });
  } catch (error) {
    console.error('Unable to fetch your rooms:', error);
    res.status(500).json({ message: 'Unable to load your rooms.' });
  }
};

const getRoom = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: 'Room not found.' });
  }

  try {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ message: 'Room not found.' });
    res.status(200).json({ room });
  } catch (error) {
    console.error('Unable to fetch room:', error);
    res.status(500).json({ message: 'Unable to load this room.' });
  }
};

const updateRoom = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    removeUploadedFiles(req.files);
    return res.status(404).json({ message: 'Room not found.' });
  }

  const fields = readRoomFields(req.body);
  if (!fields) {
    removeUploadedFiles(req.files);
    return res.status(400).json({ message: 'Enter valid details for every room field.' });
  }

  try {
    const room = await Room.findOne({ _id: req.params.id, owner: req.session.userId });
    if (!room) {
      removeUploadedFiles(req.files);
      return res.status(404).json({ message: 'Room not found or you cannot edit it.' });
    }

    const oldImages = room.images;
    Object.assign(room, fields);
    if (req.files?.length) room.images = getUploadedImageUrls(req.files);
    await room.save();
    if (req.files?.length) removeStoredImages(oldImages);
    res.status(200).json({ message: 'Room updated successfully.', room });
  } catch (error) {
    removeUploadedFiles(req.files);
    console.error('Unable to update room:', error);
    res.status(500).json({ message: 'Unable to update this room.' });
  }
};

const deleteRoom = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: 'Room not found.' });
  }

  try {
    const room = await Room.findOneAndDelete({ _id: req.params.id, owner: req.session.userId });
    if (!room) return res.status(404).json({ message: 'Room not found or you cannot delete it.' });
    removeStoredImages(room.images);
    res.status(200).json({ message: 'Room deleted successfully.' });
  } catch (error) {
    console.error('Unable to delete room:', error);
    res.status(500).json({ message: 'Unable to delete this room.' });
  }
};

module.exports = { createRoom, deleteRoom, getMyRooms, getRoom, getRooms, updateRoom };

const mongoose = require('mongoose');
const Tiffin = require('../models/tiffins');
const {
  getUploadedImageUrls,
  isValidContactNumber,
  removeStoredImages,
  removeUploadedFiles
} = require('./listingHelpers');

const foodTypes = ['Veg', 'Non-Veg'];
const mealTypes = ['Lunch', 'Dinner', 'Both'];
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const readTiffinFields = (body) => {
  const serviceName = typeof body.serviceName === 'string' ? body.serviceName.trim() : '';
  const deliveryLocation = typeof body.deliveryLocation === 'string' ? body.deliveryLocation.trim() : '';
  const foodType = typeof body.foodType === 'string' ? body.foodType.trim() : '';
  const mealType = typeof body.mealType === 'string' ? body.mealType.trim() : '';
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  const contactNumber = typeof body.contactNumber === 'string' ? body.contactNumber.trim() : '';
  const monthlyPrice = Number(body.monthlyPrice);
  const perDayPrice = Number(body.perDayPrice);

  if (!serviceName || serviceName.length > 100 || !deliveryLocation || deliveryLocation.length > 120 ||
      !foodTypes.includes(foodType) || !mealTypes.includes(mealType) ||
      !description || description.length > 2000 || !isValidContactNumber(contactNumber) ||
      body.monthlyPrice === '' || !Number.isFinite(monthlyPrice) || monthlyPrice < 0 ||
      body.perDayPrice === '' || !Number.isFinite(perDayPrice) || perDayPrice < 0) {
    return null;
  }

  return {
    serviceName,
    monthlyPrice,
    perDayPrice,
    foodType,
    mealType,
    deliveryLocation,
    description,
    contactNumber
  };
};

const createTiffin = async (req, res) => {
  const fields = readTiffinFields(req.body);
  if (!fields || !req.files?.length) {
    removeUploadedFiles(req.files);
    return res.status(400).json({ message: 'Complete all tiffin fields and upload at least one valid image.' });
  }

  try {
    const tiffin = await Tiffin.create({
      ...fields,
      images: getUploadedImageUrls(req.files),
      owner: req.session.userId
    });
    res.status(201).json({ message: 'Tiffin service posted successfully.', tiffin });
  } catch (error) {
    removeUploadedFiles(req.files);
    console.error('Unable to save tiffin service:', error);
    res.status(500).json({ message: 'Unable to save this tiffin service.' });
  }
};

const getTiffins = async (req, res) => {
  const query = {};
  const location = typeof req.query.location === 'string' ? req.query.location.trim() : '';
  const foodType = typeof req.query.foodType === 'string' ? req.query.foodType : '';
  const mealType = typeof req.query.mealType === 'string' ? req.query.mealType : '';
  const priceType = req.query.priceType === 'perDay' ? 'perDayPrice' : 'monthlyPrice';

  if (location) query.deliveryLocation = { $regex: escapeRegex(location), $options: 'i' };
  if (foodTypes.includes(foodType)) query.foodType = foodType;
  if (mealTypes.includes(mealType)) query.mealType = mealType;

  if (req.query.maxPrice !== undefined && req.query.maxPrice !== '') {
    const maxPrice = Number(req.query.maxPrice);
    if (!Number.isFinite(maxPrice) || maxPrice < 0) {
      return res.status(400).json({ message: 'Enter a valid maximum price.' });
    }
    query[priceType] = { $lte: maxPrice };
  }

  try {
    const tiffins = await Tiffin.find(query).sort({ createdAt: -1 });
    res.status(200).json({ tiffins });
  } catch (error) {
    console.error('Unable to fetch tiffin services:', error);
    res.status(500).json({ message: 'Unable to load tiffin services.' });
  }
};

const getMyTiffins = async (req, res) => {
  try {
    const tiffins = await Tiffin.find({ owner: req.session.userId }).sort({ createdAt: -1 });
    res.status(200).json({ tiffins });
  } catch (error) {
    console.error('Unable to fetch your tiffin services:', error);
    res.status(500).json({ message: 'Unable to load your tiffin services.' });
  }
};

const getTiffin = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: 'Tiffin service not found.' });
  }

  try {
    const tiffin = await Tiffin.findById(req.params.id);
    if (!tiffin) return res.status(404).json({ message: 'Tiffin service not found.' });
    res.status(200).json({ tiffin });
  } catch (error) {
    console.error('Unable to fetch tiffin service:', error);
    res.status(500).json({ message: 'Unable to load this tiffin service.' });
  }
};

const updateTiffin = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    removeUploadedFiles(req.files);
    return res.status(404).json({ message: 'Tiffin service not found.' });
  }

  const fields = readTiffinFields(req.body);
  if (!fields) {
    removeUploadedFiles(req.files);
    return res.status(400).json({ message: 'Enter valid details for every tiffin field.' });
  }

  try {
    const tiffin = await Tiffin.findOne({ _id: req.params.id, owner: req.session.userId });
    if (!tiffin) {
      removeUploadedFiles(req.files);
      return res.status(404).json({ message: 'Tiffin service not found or you cannot edit it.' });
    }

    const oldImages = tiffin.images;
    Object.assign(tiffin, fields);
    if (req.files?.length) tiffin.images = getUploadedImageUrls(req.files);
    await tiffin.save();
    if (req.files?.length) removeStoredImages(oldImages);
    res.status(200).json({ message: 'Tiffin service updated successfully.', tiffin });
  } catch (error) {
    removeUploadedFiles(req.files);
    console.error('Unable to update tiffin service:', error);
    res.status(500).json({ message: 'Unable to update this tiffin service.' });
  }
};

const deleteTiffin = async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(404).json({ message: 'Tiffin service not found.' });
  }

  try {
    const tiffin = await Tiffin.findOneAndDelete({ _id: req.params.id, owner: req.session.userId });
    if (!tiffin) return res.status(404).json({ message: 'Tiffin service not found or you cannot delete it.' });
    removeStoredImages(tiffin.images);
    res.status(200).json({ message: 'Tiffin service deleted successfully.' });
  } catch (error) {
    console.error('Unable to delete tiffin service:', error);
    res.status(500).json({ message: 'Unable to delete this tiffin service.' });
  }
};

module.exports = { createTiffin, deleteTiffin, getMyTiffins, getTiffin, getTiffins, updateTiffin };

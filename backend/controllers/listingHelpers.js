const fs = require('fs');
const path = require('path');

const removeUploadedFiles = (files = []) => {
  files.forEach((file) => {
    fs.unlink(file.path, (error) => {
      if (error) console.error('Unable to remove uploaded listing image:', error);
    });
  });
};

const removeStoredImages = (imageUrls = []) => {
  imageUrls.forEach((imageUrl) => {
    if (!imageUrl || !imageUrl.startsWith('/uploads/')) return;
    const filePath = path.join(__dirname, '..', 'uploads', path.basename(imageUrl));
    fs.unlink(filePath, (error) => {
      if (error) console.error('Unable to remove stored listing image:', error);
    });
  });
};

const getUploadedImageUrls = (files = []) => files.map((file) => `/uploads/${file.filename}`);

const parseFacilities = (value) => {
  if (typeof value !== 'string') return [];
  return [...new Set(value.split(',').map((facility) => facility.trim()).filter(Boolean))];
};

const isValidContactNumber = (value) => /^\+?[\d\s()-]{7,20}$/.test(value);

module.exports = {
  getUploadedImageUrls,
  isValidContactNumber,
  parseFacilities,
  removeStoredImages,
  removeUploadedFiles
};

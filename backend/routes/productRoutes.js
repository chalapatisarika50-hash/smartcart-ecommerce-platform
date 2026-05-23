const express = require('express');
const multer = require('multer');
const path = require('path');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');

const router = express.Router();

// 1. Multer Local Harddrive Storage Setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // Save to backend/uploads directory
    cb(null, path.join(__dirname, '../uploads/'));
  },
  filename: function (req, file, cb) {
    const uniqueId = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'product-' + uniqueId + path.extname(file.originalname).toLowerCase());
  }
});

// 2. File Extention Constraints
const imageFileFilter = (req, file, cb) => {
  const allowedExtensions = /jpg|jpeg|png|webp|gif/;
  const extnameVerification = allowedExtensions.test(path.extname(file.originalname).toLowerCase());
  const mimeVerification = allowedExtensions.test(file.mimetype);

  if (extnameVerification && mimeVerification) {
    cb(null, true);
  } else {
    cb(new Error('Validation Failure: Applet supports standard images format only (.jpg, .jpeg, .png, .webp, .gif)'));
  }
};

// 3. Instantiate multer middleware
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // Max file size: 5MB
  fileFilter: imageFileFilter
});

// GET list of catalog items / POST new item (Admin)
router.route('/')
  .get(getProducts)
  .post(protect, admin, upload.single('image'), createProduct);

// GET details / UPDATE item / DELETE item (Admin)
router.route('/:id')
  .get(getProductById)
  .put(protect, admin, upload.single('image'), updateProduct)
  .delete(protect, admin, deleteProduct);

module.exports = router;

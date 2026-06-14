const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    slug: { type: String, required: true, unique: true, index: true },
    category: { type: String, required: true, index: true },
    brand: { type: String, index: true },
    price: { type: Number, required: true, index: true },
    rating: { type: Number, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true },
    description: { type: String },
    thumbnail: { type: String },
  },
  { timestamps: true },
);

// Compound index for common filtering/sorting path.
productSchema.index({ isActive: 1, category: 1, createdAt: -1 });

const Product = mongoose.model('Product', productSchema);

module.exports = {
  Product,
};

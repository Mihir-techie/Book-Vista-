const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  coverImage: { type: String, required: true },
  category: { type: String, required: true },
}, { timestamps: true });

// For search index
BookSchema.index({ title: 'text', author: 'text', category: 'text' });

module.exports = mongoose.model('Book', BookSchema);

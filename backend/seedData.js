const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Book = require('./models/Book');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const categories = ['Fiction', 'Science Fiction', 'Fantasy', 'Mystery', 'Biography', 'Technology', 'History'];

const books = [];
for (let i = 1; i <= 60; i++) {
  books.push({
    title: `BookVista Exclusive ${i}: The Journey`,
    author: `Bestselling Author ${i}`,
    price: Math.floor(Math.random() * 30) + 10.99,
    description: `This is an impressive description for book ${i}, featuring beautiful themes and compelling narratives. Dive into the world of ideas perfectly crafted for the Kindle-like reading experience.`,
    coverImage: `https://picsum.photos/seed/bookvista${i}/400/600`,
    category: categories[Math.floor(Math.random() * categories.length)],
  });
}

const importData = async () => {
  try {
    await Book.deleteMany();
    console.log('Existing books removed.');

    await Book.insertMany(books);
    console.log('60 Books Seeded successfully into MongoDB!');

    process.exit();
  } catch (error) {
    console.error(`Error with seeding: ${error.message}`);
    process.exit(1);
  }
};

importData();

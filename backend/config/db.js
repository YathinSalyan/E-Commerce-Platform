const mongoose = require('mongoose');
require('dotenv').config(); // 👈 IMPORTANT

const connectDB = async () => {
  try {
    const mongoUri =
      process.env.MONGO_URI ||
      process.env.MONGODB_URI ||
      'mongodb://127.0.0.1:27017/ecommerce';

    if (!process.env.MONGO_URI && !process.env.MONGODB_URI) {
      console.warn(
        '⚠️ No MONGO_URI found in environment — using local fallback:',
        mongoUri
      );
    }

    const conn = await mongoose.connect(mongoUri);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);

    const db = mongoose.connection.db;

    // Product indexes
    await db.collection('products').createIndex({ name: 'text', description: 'text' });
    await db.collection('products').createIndex({ category: 1 });
    await db.collection('products').createIndex({ price: 1 });
    await db.collection('products').createIndex({ rating: -1 });
    await db.collection('products').createIndex({ createdAt: -1 });

    // Order indexes
    await db.collection('orders').createIndex({ user: 1, createdAt: -1 });
    await db.collection('orders').createIndex({ status: 1 });

    console.log('📌 Database indexes created successfully');
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;

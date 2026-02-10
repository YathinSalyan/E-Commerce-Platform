// Product Seeder Script
// Place this file in: backend/seedProducts.js
// Run with: node seedProducts.js

const mongoose = require('mongoose');
require('dotenv').config();

// Product Schema (same as your model)
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  category: {
    type: String,
    required: true,
    enum: ['Electronics', 'Clothing', 'Books', 'Home & Garden', 'Sports', 'Toys', 'Other'],
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  images: [{
    type: String,
    required: true,
  }],
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
  reviews: [{
    user: mongoose.Schema.Types.ObjectId,
    name: String,
    rating: Number,
    comment: String,
    createdAt: { type: Date, default: Date.now },
  }],
  featured: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Product = mongoose.model('Product', productSchema);

// Sample products data
const sampleProducts = [
  // Electronics
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling headphones with 30-hour battery life. Crystal clear sound quality with deep bass and comfortable ear cushions perfect for long listening sessions.',
    price: 149.99,
    category: 'Electronics',
    stock: 50,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'],
    rating: 4.5,
    numReviews: 128,
    featured: true,
  },
  {
    name: 'Smart Watch Series 5',
    description: 'Advanced fitness tracking, heart rate monitoring, GPS, and smartphone notifications. Water-resistant up to 50 meters with a stunning AMOLED display.',
    price: 299.99,
    category: 'Electronics',
    stock: 35,
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'],
    rating: 4.7,
    numReviews: 256,
    featured: true,
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB backlit mechanical keyboard with customizable keys. Cherry MX switches for precise gaming and typing. Programmable macro keys and USB passthrough.',
    price: 129.99,
    category: 'Electronics',
    stock: 45,
    images: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500'],
    rating: 4.6,
    numReviews: 89,
    featured: false,
  },
  {
    name: 'Wireless Mouse - Ergonomic',
    description: 'Ergonomic wireless mouse with adjustable DPI settings up to 4800. Rechargeable battery lasts up to 3 months on a single charge.',
    price: 39.99,
    category: 'Electronics',
    stock: 100,
    images: ['https://images.unsplash.com/photo-1527814050087-3793815479db?w=500'],
    rating: 4.3,
    numReviews: 67,
    featured: false,
  },
  {
    name: '4K Ultra HD Webcam',
    description: 'Professional 4K webcam with auto-focus and built-in noise-cancelling microphone. Perfect for streaming, video calls, and content creation.',
    price: 89.99,
    category: 'Electronics',
    stock: 60,
    images: ['https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500'],
    rating: 4.4,
    numReviews: 142,
    featured: true,
  },

  // Clothing
  {
    name: 'Classic White Sneakers',
    description: 'Timeless white leather sneakers with premium comfort insoles. Versatile design pairs perfectly with any outfit, from casual to smart casual.',
    price: 79.99,
    category: 'Clothing',
    stock: 80,
    images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500'],
    rating: 4.5,
    numReviews: 203,
    featured: true,
  },
  {
    name: 'Denim Jacket - Vintage Wash',
    description: 'Classic denim jacket with a vintage wash finish. Made from premium quality denim with authentic brass buttons and adjustable waist tabs.',
    price: 89.99,
    category: 'Clothing',
    stock: 40,
    images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500'],
    rating: 4.6,
    numReviews: 156,
    featured: false,
  },
  {
    name: 'Cotton T-Shirt Pack (3-Pack)',
    description: 'Premium 100% cotton t-shirts in black, white, and gray. Soft, breathable fabric that maintains its shape wash after wash.',
    price: 34.99,
    category: 'Clothing',
    stock: 120,
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'],
    rating: 4.7,
    numReviews: 412,
    featured: false,
  },

  // Books
  {
    name: 'The Art of Programming',
    description: 'Comprehensive guide to modern software development practices. Covers design patterns, clean code principles, and real-world examples.',
    price: 49.99,
    category: 'Books',
    stock: 75,
    images: ['https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500'],
    rating: 4.8,
    numReviews: 324,
    featured: true,
  },
  {
    name: 'Mastering React & Redux',
    description: 'Complete guide to building modern web applications with React and Redux. Includes hooks, context API, and performance optimization techniques.',
    price: 44.99,
    category: 'Books',
    stock: 65,
    images: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500'],
    rating: 4.6,
    numReviews: 189,
    featured: false,
  },
  {
    name: 'Digital Marketing Handbook',
    description: 'Complete guide to digital marketing strategies including SEO, social media, email marketing, and analytics. Updated for 2024.',
    price: 39.99,
    category: 'Books',
    stock: 90,
    images: ['https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500'],
    rating: 4.5,
    numReviews: 234,
    featured: false,
  },

  // Home & Garden
  {
    name: 'Indoor Plant Collection (5 Plants)',
    description: 'Beautiful collection of easy-to-care-for indoor plants including pothos, snake plant, and spider plant. Perfect for beginners and air purification.',
    price: 59.99,
    category: 'Home & Garden',
    stock: 30,
    images: ['https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500'],
    rating: 4.7,
    numReviews: 178,
    featured: true,
  },
  {
    name: 'Ceramic Coffee Mug Set',
    description: 'Set of 4 handcrafted ceramic mugs in modern minimalist design. Microwave and dishwasher safe. Each mug holds 12oz.',
    price: 29.99,
    category: 'Home & Garden',
    stock: 85,
    images: ['https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500'],
    rating: 4.4,
    numReviews: 156,
    featured: false,
  },
  {
    name: 'LED String Lights - 50ft',
    description: 'Warm white LED string lights perfect for indoor and outdoor decoration. Energy-efficient with 8 lighting modes and remote control.',
    price: 24.99,
    category: 'Home & Garden',
    stock: 110,
    images: ['https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500'],
    rating: 4.6,
    numReviews: 267,
    featured: false,
  },

  // Sports
  {
    name: 'Yoga Mat - Premium Non-Slip',
    description: 'Extra thick 6mm yoga mat with excellent cushioning and non-slip texture. Comes with carrying strap. Perfect for yoga, pilates, and stretching.',
    price: 34.99,
    category: 'Sports',
    stock: 95,
    images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500'],
    rating: 4.5,
    numReviews: 289,
    featured: false,
  },
  {
    name: 'Resistance Bands Set',
    description: 'Set of 5 resistance bands with different resistance levels. Includes door anchor, handles, and ankle straps. Perfect for home workouts.',
    price: 27.99,
    category: 'Sports',
    stock: 120,
    images: ['https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500'],
    rating: 4.6,
    numReviews: 345,
    featured: true,
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Insulated stainless steel water bottle keeps drinks cold for 24 hours or hot for 12 hours. BPA-free with leak-proof lid. 32oz capacity.',
    price: 29.99,
    category: 'Sports',
    stock: 150,
    images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500'],
    rating: 4.7,
    numReviews: 412,
    featured: false,
  },

  // Toys
  {
    name: 'Building Blocks Set - 500 Pieces',
    description: 'Creative building blocks set with 500 pieces in various colors and shapes. Compatible with major brands. Includes storage box and idea booklet.',
    price: 44.99,
    category: 'Toys',
    stock: 70,
    images: ['https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=500'],
    rating: 4.8,
    numReviews: 567,
    featured: true,
  },
  {
    name: 'Educational STEM Robot Kit',
    description: 'Build and program your own robot! Includes all components and step-by-step guide. Great for learning coding and robotics. Ages 8+.',
    price: 79.99,
    category: 'Toys',
    stock: 45,
    images: ['https://images.unsplash.com/photo-1563207153-f403bf289096?w=500'],
    rating: 4.7,
    numReviews: 234,
    featured: false,
  },
  {
    name: 'Puzzle Collection - 1000 Pieces',
    description: 'Beautiful landscape puzzle with 1000 pieces. High-quality printing on premium cardboard. Includes poster guide. Finished size: 27" x 20".',
    price: 19.99,
    category: 'Toys',
    stock: 100,
    images: ['https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=500'],
    rating: 4.5,
    numReviews: 189,
    featured: false,
  },
];

// Seed function
async function seedProducts() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`✅ Added ${products.length} products to database`);

    console.log('\n📊 Products by category:');
    const categories = await Product.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
    ]);
    categories.forEach((cat) => {
      console.log(`   ${cat._id}: ${cat.count} products`);
    });

    console.log('\n🎉 Database seeding completed successfully!');
    console.log('👉 You can now browse products at http://localhost:3000/products');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seeder
seedProducts();
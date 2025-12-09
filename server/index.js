require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Product = require('./models/Product');
const Message = require('./models/Message');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/temanggung_coffee')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB Connection Error:', err));

// Routes
const authRoutes = require('./routes/auth');
const orderRoutes = require('./routes/order');

app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);

// Get all products
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Seed products (optional, for dev)
app.post('/api/products/seed', async (req, res) => {
  try {
    const seedData = [
      {
        name: 'Arabica Sindoro',
        description: 'Grown on the slopes of Mount Sindoro, featuring bright acidity and citrus notes.',
        price: 15.00,
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1000&auto=format&fit=crop',
        roastLevel: 'Medium',
        tastingNotes: ['Citrus', 'Floral', 'Caramel']
      },
      {
        name: 'Robusta Temanggung',
        description: 'Full-bodied with a chocolaty aroma, perfect for espresso blends.',
        price: 12.50,
        image: 'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?q=80&w=1000&auto=format&fit=crop',
        roastLevel: 'Dark',
        tastingNotes: ['Chocolate', 'Nutty', 'Bold']
      },
      {
        name: 'Peaberry Reserve',
        description: 'Rare single-bean coffee cherries, offering a complex and concentrated flavor profile.',
        price: 20.00,
        image: 'https://images.unsplash.com/photo-1552346990-28e67fac44c4?q=80&w=1000&auto=format&fit=crop',
        roastLevel: 'Light',
        tastingNotes: ['Berries', 'Honey', 'Spices']
      },
      {
        name: 'Java Mocha',
        description: 'A classic blend with deep earthy tones and a smooth finish.',
        price: 14.00,
        image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1000&auto=format&fit=crop',
        roastLevel: 'Medium-Dark',
        tastingNotes: ['Earth', 'Spice', 'Cocoa']
      },
      {
        name: 'Sumatra Mandheling',
        description: 'Syrupy body with hints of chocolate and brown sugar.',
        price: 16.50,
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1000&auto=format&fit=crop',
        roastLevel: 'Dark',
        tastingNotes: ['Chocolate', 'Brown Sugar', 'Herbal']
      },
      {
        name: 'Bali Blue Moon',
        description: 'Smooth body with chocolate and vanilla bean notes.',
        price: 18.00,
        image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop',
        roastLevel: 'Medium',
        tastingNotes: ['Vanilla', 'Chocolate', 'Nutmeg']
      }
    ];
    await Product.deleteMany({});
    const created = await Product.insertMany(seedData);
    res.json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Submit a message
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const newMessage = new Message({ name, email, subject, message });
    await newMessage.save();
    res.status(201).json({ message: 'Message sent successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

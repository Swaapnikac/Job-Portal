const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { body, param, validationResult } = require('express-validator');
const multer = require('multer');
const path = require('path');
const User = require('./models/user');

// Initialize Express
const app = express();
const port = 3000;

// MongoDB Connection
mongoose.connect('mongodb+srv://swaapnika:qwertyuiop@cluster0.3r9ag.mongodb.net/', {
})
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Failed to connect to MongoDB', err));

app.use(express.json()); // Middleware to parse JSON bodies

// File storage configuration for Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads/images'); // Save to images folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // Use timestamp as filename
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPEG, PNG, and GIF formats are allowed'), false);
    }
  },
});

// Route: Create a user
app.post('/user/create', [
  body('fullName').isString().isLength({ min: 1 }).withMessage('Full Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/).withMessage('Password must be strong'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  try {
    const { fullName, email, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({ fullName, email, passwordHash });
    await user.save();
    res.status(201).json({ message: 'User created successfully' });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(422).json({ message: 'Email already in use' });
    }
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route: Update user details (fullName, password)
app.put('/user/edit/:email', [
  param('email').isEmail(),
  body('fullName').isString().isLength({ min: 1 }).withMessage('Full Name is required'),
  body('password').matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/).withMessage('Password must be strong'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  try {
    const { email } = req.params;
    const { fullName, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.fullName = fullName;
    user.passwordHash = await bcrypt.hash(password, 10);
    await user.save();

    res.status(200).json({ message: 'User updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route: Delete a user by email
app.delete('/user/delete/:email', [
  param('email').isEmail(),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }

  try {
    const { email } = req.params;
    const deletedUser = await User.findOneAndDelete({ email });
    if (!deletedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route: Get all users
app.get('/user/getAll', async (req, res) => {
  try {
    const users = await User.find().select('fullName email imagePath');
    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route: Upload image for a user
app.post('/user/uploadImage', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const imagePath = `/uploads/images/${req.file.filename}`;
    const user = await User.findById(req.body.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.imagePath = imagePath;
    await user.save();

    res.status(200).json({ message: 'Image uploaded successfully', imagePath });
  } catch (err) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
